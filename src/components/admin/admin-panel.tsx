"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, Plus, Edit, Trash2, Save, X, Train, MapPin, Users,
  ChefHat, Building2, Search, RefreshCw, AlertTriangle, CheckCircle,
  ChevronLeft, ChevronRight, MoreVertical, AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Types
interface Route {
  id: string;
  name: string;
  code: string;
  origin: string;
  destination: string;
  distance: number;
  duration: number;
  createdAt: Date;
  updatedAt: Date;
}

interface TrainData {
  id: string;
  number: string;
  name: string;
  type: string;
  routeId: string;
  capacity: number;
  frequency: string;
  departureTime: string;
  arrivalTime: string;
  route?: { name: string; code: string };
}

interface Vendor {
  id: string;
  name: string;
  code: string;
  type: string;
  region: string;
  rating: number;
  active: boolean;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  isVegetarian: boolean;
  isAvailable: boolean;
  preparationTime: number;
  shelfLife?: number;
}

interface Station {
  id: string;
  name: string;
  code: string;
  city: string;
  state: string;
  zone: string;
  platformCount: number;
  footfall: number;
}

// Form validation types
interface FormErrors {
  [key: string]: string;
}

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState("routes");
  const [routes, setRoutes] = useState<Route[]>([]);
  const [trains, setTrains] = useState<TrainData[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Dialog states
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [formData, setFormData] = useState<any>({});
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [routesRes, trainsRes, vendorsRes, menuItemsRes, stationsRes] = await Promise.all([
        fetch('/api/admin/routes'),
        fetch('/api/admin/trains'),
        fetch('/api/admin/vendors'),
        fetch('/api/admin/menu-items'),
        fetch('/api/admin/stations'),
      ]);

      const routesData = await routesRes.json();
      const trainsData = await trainsRes.json();
      const vendorsData = await vendorsRes.json();
      const menuItemsData = await menuItemsRes.json();
      const stationsData = await stationsRes.json();

      if (routesData.success) setRoutes(routesData.data);
      if (trainsData.success) setTrains(trainsData.data);
      if (vendorsData.success) setVendors(vendorsData.data);
      if (menuItemsData.success) setMenuItems(menuItemsData.data);
      if (stationsData.success) setStations(stationsData.data);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  // Form validation
  const validateForm = useCallback((): boolean => {
    const errors: FormErrors = {};

    switch (dialogType) {
      case 'route':
        if (!formData.name?.trim()) errors.name = 'Route name is required';
        if (!formData.code?.trim()) errors.code = 'Route code is required';
        if (!formData.origin?.trim()) errors.origin = 'Origin is required';
        if (!formData.destination?.trim()) errors.destination = 'Destination is required';
        if (formData.distance < 0) errors.distance = 'Distance must be positive';
        if (formData.duration < 0) errors.duration = 'Duration must be positive';
        break;

      case 'train':
        if (!formData.number?.trim()) errors.number = 'Train number is required';
        if (!formData.name?.trim()) errors.name = 'Train name is required';
        if (!formData.routeId) errors.routeId = 'Route is required';
        if (formData.capacity < 1) errors.capacity = 'Capacity must be at least 1';
        break;

      case 'vendor':
        if (!formData.name?.trim()) errors.name = 'Vendor name is required';
        if (!formData.code?.trim()) errors.code = 'Vendor code is required';
        if (formData.rating < 0 || formData.rating > 5) errors.rating = 'Rating must be between 0 and 5';
        if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
          errors.contactEmail = 'Invalid email format';
        }
        break;

      case 'menuItem':
        if (!formData.name?.trim()) errors.name = 'Item name is required';
        if (!formData.category?.trim()) errors.category = 'Category is required';
        if (formData.price === undefined || formData.price === null || formData.price < 0) {
          errors.price = 'Valid price is required';
        }
        if (formData.preparationTime < 0) errors.preparationTime = 'Prep time must be positive';
        break;

      case 'station':
        if (!formData.name?.trim()) errors.name = 'Station name is required';
        if (!formData.code?.trim()) errors.code = 'Station code is required';
        if (!formData.city?.trim()) errors.city = 'City is required';
        if (!formData.state?.trim()) errors.state = 'State is required';
        if (formData.platformCount < 1) errors.platformCount = 'At least 1 platform required';
        break;
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [dialogType, formData]);

  const handleOpenDialog = (type: string, item?: any) => {
    setDialogType(type);
    setFormErrors({});
    if (item) {
      setEditingItem(item);
      setFormData({ ...item });
    } else {
      setEditingItem(null);
      setFormData(getDefaultFormData(type));
    }
    setIsDialogOpen(true);
  };

  const getDefaultFormData = (type: string) => {
    switch (type) {
      case 'route':
        return { name: '', code: '', origin: '', destination: '', distance: 0, duration: 0 };
      case 'train':
        return { number: '', name: '', type: 'Express', routeId: '', capacity: 500, frequency: 'Daily', departureTime: '00:00', arrivalTime: '00:00' };
      case 'vendor':
        return { name: '', code: '', type: 'Kitchen', region: 'North', rating: 3.5, active: true, contactEmail: '', contactPhone: '', address: '' };
      case 'menuItem':
        return { name: '', category: 'Main Course', price: 0, description: '', isVegetarian: true, isAvailable: true, preparationTime: 15, shelfLife: 4 };
      case 'station':
        return { name: '', code: '', city: '', state: '', zone: 'NR', platformCount: 1, footfall: 0 };
      default:
        return {};
    }
  };

  const getEndpoint = (type: string) => {
    const endpoints: Record<string, string> = {
      route: '/api/admin/routes',
      train: '/api/admin/trains',
      vendor: '/api/admin/vendors',
      menuItem: '/api/admin/menu-items',
      station: '/api/admin/stations',
    };
    return endpoints[type] || `/api/admin/${type}s`;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error("Please fix the form errors");
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = getEndpoint(dialogType);
      const method = editingItem ? 'PUT' : 'POST';
      const body = editingItem ? { ...formData, id: editingItem.id } : formData;

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      
      if (data.success) {
        toast.success(editingItem ? `${dialogType} updated successfully` : `${dialogType} created successfully`);
        setIsDialogOpen(false);
        fetchAllData();
      } else {
        toast.error(data.error || 'Failed to save');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (type: string, id: string) => {
    try {
      const endpoint = getEndpoint(type);
      const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      
      if (data.success) {
        toast.success(`${type} deleted successfully`);
        setDeleteConfirm(null);
        fetchAllData();
      } else {
        toast.error(data.error || 'Failed to delete');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete');
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    // Clear error when field is updated
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const renderFormField = (field: string, label: string, type: string = 'text', options?: string[]) => (
    <div className="space-y-2">
      <Label htmlFor={field} className="text-slate-700">
        {label}
        {['name', 'code', 'category', 'origin', 'destination', 'number', 'city', 'state'].includes(field) && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </Label>
      {type === 'select' ? (
        <Select value={formData[field]?.toString() || ''} onValueChange={(v) => updateFormData(field, v)}>
          <SelectTrigger className={`bg-white border-slate-200 ${formErrors[field] ? 'border-red-500' : ''}`}>
            <SelectValue placeholder={`Select ${label}`} />
          </SelectTrigger>
          <SelectContent>
            {options?.map(opt => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : type === 'textarea' ? (
        <Textarea
          id={field}
          value={formData[field] || ''}
          onChange={(e) => updateFormData(field, e.target.value)}
          className={`bg-white border-slate-200 ${formErrors[field] ? 'border-red-500' : ''}`}
        />
      ) : type === 'boolean' ? (
        <Select 
          value={formData[field] === true ? 'true' : formData[field] === false ? 'false' : ''} 
          onValueChange={(v) => updateFormData(field, v === 'true')}
        >
          <SelectTrigger className={`bg-white border-slate-200 ${formErrors[field] ? 'border-red-500' : ''}`}>
            <SelectValue placeholder={`Select ${label}`} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">Yes</SelectItem>
            <SelectItem value="false">No</SelectItem>
          </SelectContent>
        </Select>
      ) : (
        <Input
          id={field}
          type={type}
          value={formData[field] ?? ''}
          onChange={(e) => updateFormData(field, type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
          className={`bg-white border-slate-200 ${formErrors[field] ? 'border-red-500' : ''}`}
        />
      )}
      {formErrors[field] && (
        <p className="text-red-500 text-sm flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {formErrors[field]}
        </p>
      )}
    </div>
  );

  const renderDialog = () => {
    const titles: Record<string, string> = {
      route: editingItem ? 'Edit Route' : 'Add New Route',
      train: editingItem ? 'Edit Train' : 'Add New Train',
      vendor: editingItem ? 'Edit Vendor' : 'Add New Vendor',
      menuItem: editingItem ? 'Edit Menu Item' : 'Add New Menu Item',
      station: editingItem ? 'Edit Station' : 'Add New Station',
    };

    return (
      <Dialog open={isDialogOpen} onOpenChange={(open) => {
        setIsDialogOpen(open);
        if (!open) setFormErrors({});
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-slate-800">{titles[dialogType]}</DialogTitle>
            <DialogDescription className="text-slate-500">
              Fill in the details below to {editingItem ? 'update' : 'create'} a {dialogType}. 
              Fields marked with <span className="text-red-500">*</span> are required.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            {dialogType === 'route' && (
              <>
                {renderFormField('name', 'Route Name')}
                {renderFormField('code', 'Route Code')}
                {renderFormField('origin', 'Origin Station')}
                {renderFormField('destination', 'Destination Station')}
                {renderFormField('distance', 'Distance (km)', 'number')}
                {renderFormField('duration', 'Duration (hours)', 'number')}
              </>
            )}
            
            {dialogType === 'train' && (
              <>
                {renderFormField('number', 'Train Number')}
                {renderFormField('name', 'Train Name')}
                {renderFormField('type', 'Train Type', 'select', ['Rajdhani', 'Shatabdi', 'Express', 'Superfast', 'Duronto', 'Garib Rath'])}
                <div className="space-y-2">
                  <Label className="text-slate-700">
                    Route
                    <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Select value={formData.routeId || ''} onValueChange={(v) => updateFormData('routeId', v)}>
                    <SelectTrigger className={`bg-white border-slate-200 ${formErrors.routeId ? 'border-red-500' : ''}`}>
                      <SelectValue placeholder="Select Route" />
                    </SelectTrigger>
                    <SelectContent>
                      {routes.map(route => (
                        <SelectItem key={route.id} value={route.id}>{route.name} ({route.code})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.routeId && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.routeId}
                    </p>
                  )}
                </div>
                {renderFormField('capacity', 'Capacity', 'number')}
                {renderFormField('frequency', 'Frequency', 'select', ['Daily', 'Except Sunday', 'Mon, Wed, Fri', 'Tue, Thu, Sat', 'Weekly'])}
                {renderFormField('departureTime', 'Departure Time')}
                {renderFormField('arrivalTime', 'Arrival Time')}
              </>
            )}
            
            {dialogType === 'vendor' && (
              <>
                {renderFormField('name', 'Vendor Name')}
                {renderFormField('code', 'Vendor Code')}
                {renderFormField('type', 'Vendor Type', 'select', ['Kitchen', 'Base Kitchen', 'Refreshment Room', 'Catering Service'])}
                {renderFormField('region', 'Region', 'select', ['North', 'South', 'East', 'West', 'Central'])}
                {renderFormField('rating', 'Rating', 'number')}
                {renderFormField('active', 'Active', 'boolean')}
                {renderFormField('contactEmail', 'Contact Email', 'email')}
                {renderFormField('contactPhone', 'Contact Phone', 'tel')}
                <div className="col-span-2">
                  {renderFormField('address', 'Address', 'textarea')}
                </div>
              </>
            )}
            
            {dialogType === 'menuItem' && (
              <>
                {renderFormField('name', 'Item Name')}
                {renderFormField('category', 'Category', 'select', ['Main Course', 'Snacks', 'Beverages', 'Breakfast', 'Dessert', 'Combo'])}
                {renderFormField('price', 'Price (₹)', 'number')}
                <div className="col-span-2">
                  {renderFormField('description', 'Description', 'textarea')}
                </div>
                {renderFormField('isVegetarian', 'Vegetarian', 'boolean')}
                {renderFormField('isAvailable', 'Available', 'boolean')}
                {renderFormField('preparationTime', 'Prep Time (min)', 'number')}
                {renderFormField('shelfLife', 'Shelf Life (hours)', 'number')}
              </>
            )}
            
            {dialogType === 'station' && (
              <>
                {renderFormField('name', 'Station Name')}
                {renderFormField('code', 'Station Code')}
                {renderFormField('city', 'City')}
                {renderFormField('state', 'State')}
                {renderFormField('zone', 'Zone', 'select', ['NR', 'ER', 'WR', 'SR', 'CR', 'NER', 'NFR', 'SER', 'ECR', 'ECOR', 'NWR', 'NCR', 'SECR', 'SWR', 'WCR'])}
                {renderFormField('platformCount', 'Platform Count', 'number')}
                {renderFormField('footfall', 'Daily Footfall', 'number')}
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="border-slate-200" disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                  />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {editingItem ? 'Update' : 'Create'}
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  };

  const renderDataTable = (type: string, data: any[], columns: { key: string; label: string; render?: (item: any) => React.ReactNode }[]) => {
    const filteredData = data.filter(item => 
      Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );

    return (
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                {columns.map(col => (
                  <TableHead key={col.key} className="font-semibold text-slate-700">{col.label}</TableHead>
                ))}
                <TableHead className="font-semibold text-slate-700 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} className="text-center py-8 text-slate-500">
                    No data found
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50">
                    {columns.map(col => (
                      <TableCell key={col.key} className="text-slate-600">
                        {col.render ? col.render(item) : item[col.key]}
                      </TableCell>
                    ))}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDialog(type, item)}
                          className="text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        {deleteConfirm === item.id ? (
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(type, item.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              Confirm
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteConfirm(null)}
                              className="text-slate-500"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteConfirm(item.id)}
                            className="text-slate-500 hover:text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white border-slate-200 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-slate-800 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-500" />
                Admin Panel
              </CardTitle>
              <CardDescription className="text-slate-500">
                Manage routes, trains, vendors, menu items, and stations
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-64 bg-white border-slate-200"
                />
              </div>
              <Button variant="outline" onClick={fetchAllData} className="border-slate-200 text-slate-600">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="routes" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-600">
            <MapPin className="w-4 h-4 mr-2" />
            Routes ({routes.length})
          </TabsTrigger>
          <TabsTrigger value="trains" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-600">
            <Train className="w-4 h-4 mr-2" />
            Trains ({trains.length})
          </TabsTrigger>
          <TabsTrigger value="vendors" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-600">
            <Users className="w-4 h-4 mr-2" />
            Vendors ({vendors.length})
          </TabsTrigger>
          <TabsTrigger value="menuItems" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-600">
            <ChefHat className="w-4 h-4 mr-2" />
            Menu Items ({menuItems.length})
          </TabsTrigger>
          <TabsTrigger value="stations" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-600">
            <Building2 className="w-4 h-4 mr-2" />
            Stations ({stations.length})
          </TabsTrigger>
        </TabsList>

        {/* Routes Tab */}
        <TabsContent value="routes">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800 text-lg">Route Management</CardTitle>
                <Button onClick={() => handleOpenDialog('route')} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Route
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {renderDataTable('route', routes, [
                { key: 'code', label: 'Code' },
                { key: 'name', label: 'Name' },
                { key: 'origin', label: 'Origin' },
                { key: 'destination', label: 'Destination' },
                { key: 'distance', label: 'Distance (km)', render: (r) => r.distance.toLocaleString() },
                { key: 'duration', label: 'Duration (h)', render: (r) => r.duration },
              ])}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trains Tab */}
        <TabsContent value="trains">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800 text-lg">Train Management</CardTitle>
                <Button onClick={() => handleOpenDialog('train')} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Train
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {renderDataTable('train', trains, [
                { key: 'number', label: 'Number' },
                { key: 'name', label: 'Name' },
                { key: 'type', label: 'Type', render: (t) => <Badge variant="outline" className="border-slate-200">{t.type}</Badge> },
                { key: 'routeId', label: 'Route', render: (t) => t.route?.name || '-' },
                { key: 'capacity', label: 'Capacity', render: (t) => t.capacity.toLocaleString() },
                { key: 'frequency', label: 'Frequency' },
              ])}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vendors Tab */}
        <TabsContent value="vendors">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800 text-lg">Vendor Management</CardTitle>
                <Button onClick={() => handleOpenDialog('vendor')} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vendor
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {renderDataTable('vendor', vendors, [
                { key: 'code', label: 'Code' },
                { key: 'name', label: 'Name' },
                { key: 'type', label: 'Type', render: (v) => <Badge variant="outline" className="border-slate-200">{v.type}</Badge> },
                { key: 'region', label: 'Region' },
                { key: 'rating', label: 'Rating', render: (v) => <span className="text-amber-500">★ {v.rating.toFixed(1)}</span> },
                { key: 'active', label: 'Status', render: (v) => (
                  <Badge className={v.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}>
                    {v.active ? 'Active' : 'Inactive'}
                  </Badge>
                )},
              ])}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Menu Items Tab */}
        <TabsContent value="menuItems">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800 text-lg">Menu Item Management</CardTitle>
                <Button onClick={() => handleOpenDialog('menuItem')} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Menu Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {renderDataTable('menuItem', menuItems, [
                { key: 'name', label: 'Name' },
                { key: 'category', label: 'Category', render: (m) => <Badge variant="outline" className="border-slate-200">{m.category}</Badge> },
                { key: 'price', label: 'Price', render: (m) => `₹${m.price.toLocaleString()}` },
                { key: 'isVegetarian', label: 'Type', render: (m) => (
                  <Badge className={m.isVegetarian ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                    {m.isVegetarian ? 'Veg' : 'Non-Veg'}
                  </Badge>
                )},
                { key: 'preparationTime', label: 'Prep Time', render: (m) => `${m.preparationTime} min` },
                { key: 'isAvailable', label: 'Available', render: (m) => (
                  <Badge className={m.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}>
                    {m.isAvailable ? 'Yes' : 'No'}
                  </Badge>
                )},
              ])}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stations Tab */}
        <TabsContent value="stations">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-800 text-lg">Station Management</CardTitle>
                <Button onClick={() => handleOpenDialog('station')} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Station
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {renderDataTable('station', stations, [
                { key: 'code', label: 'Code' },
                { key: 'name', label: 'Name' },
                { key: 'city', label: 'City' },
                { key: 'state', label: 'State' },
                { key: 'zone', label: 'Zone', render: (s) => <Badge variant="outline" className="border-slate-200">{s.zone}</Badge> },
                { key: 'platformCount', label: 'Platforms' },
                { key: 'footfall', label: 'Daily Footfall', render: (s) => s.footfall.toLocaleString() },
              ])}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog */}
      {renderDialog()}
    </div>
  );
}
