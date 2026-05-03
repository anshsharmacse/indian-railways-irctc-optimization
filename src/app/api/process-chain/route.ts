import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const processSteps = await db.processStep.findMany({
      orderBy: { order: 'asc' },
    });

    // Calculate overall chain efficiency
    const avgEfficiency = processSteps.reduce((sum, step) => sum + step.efficiency, 0) / processSteps.length;
    const totalAvgTime = processSteps.reduce((sum, step) => sum + step.avgTime, 0);

    // Identify bottlenecks
    const bottlenecks = processSteps
      .filter((step) => step.efficiency < 85)
      .map((step) => ({
        stage: step.stage,
        efficiency: step.efficiency,
        avgTime: step.avgTime,
        issues: JSON.parse(step.bottlenecks || '[]'),
      }));

    // Compile improvements
    const improvements: Array<{ stage: string; priority: string; actions: string[] }> = [];
    processSteps.forEach((step) => {
      const stepImprovements = JSON.parse(step.improvements || '[]');
      if (stepImprovements.length > 0) {
        improvements.push({
          stage: step.stage,
          priority: step.efficiency < 80 ? 'High' : step.efficiency < 90 ? 'Medium' : 'Low',
          actions: stepImprovements,
        });
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        steps: processSteps.map((step) => ({
          ...step,
          bottlenecks: JSON.parse(step.bottlenecks || '[]'),
          improvements: JSON.parse(step.improvements || '[]'),
        })),
        summary: {
          avgEfficiency,
          totalAvgTime,
          bottleneckCount: bottlenecks.length,
        },
        bottlenecks,
        improvements,
      },
    });
  } catch (error) {
    console.error('Process chain API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch process chain' },
      { status: 500 }
    );
  }
}
