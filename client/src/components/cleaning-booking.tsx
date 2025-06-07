import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Fan } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type Property } from "@shared/schema";
import { CLEANING_SERVICE_TYPES } from "@/lib/constants";

interface CleaningBookingProps {
  property?: Property;
  trigger?: React.ReactNode;
}

export default function CleaningBooking({ property, trigger }: CleaningBookingProps) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  const [formData, setFormData] = useState({
    serviceType: "",
    duration: "",
    specialInstructions: "",
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: any) => {
      const response = await apiRequest("POST", "/api/cleaning-services", bookingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed",
        description: "Your cleaning service has been scheduled successfully.",
      });
      setOpen(false);
      setFormData({ serviceType: "", duration: "", specialInstructions: "" });
      setDate(undefined);
      queryClient.invalidateQueries({ queryKey: ["/api/cleaning-services"] });
    },
    onError: () => {
      toast({
        title: "Booking Failed",
        description: "Failed to schedule cleaning service. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !formData.serviceType) {
      toast({
        title: "Missing Information",
        description: "Please select a date and service type.",
        variant: "destructive",
      });
      return;
    }

    const bookingData = {
      propertyId: property?.id,
      userId: 1, // Mock user ID
      serviceType: formData.serviceType,
      scheduledDate: date.toISOString(),
      duration: formData.duration ? parseInt(formData.duration) : 3,
      price: getServicePrice(formData.serviceType),
      specialInstructions: formData.specialInstructions,
    };

    createBookingMutation.mutate(bookingData);
  };

  const getServicePrice = (serviceType: string): string => {
    const prices: { [key: string]: string } = {
      weekly: "150",
      "bi-weekly": "200",
      monthly: "300",
      "move-in": "400",
      "move-out": "400",
      "deep-clean": "500",
    };
    return prices[serviceType] || "200";
  };

  const defaultTrigger = (
    <Button className="btn-topaz">
      <Fan className="w-4 h-4 mr-2" />
      Schedule Cleaning
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-slate-dark border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-white">Schedule Cleaning Service</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {property && (
            <Card className="bg-slate-medium border-gray-600">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-lg">Property Details</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white font-medium">{property.title}</p>
                <p className="text-gray-400">{property.location}</p>
                {property.sqft && (
                  <p className="text-gray-400">{property.sqft.toLocaleString()} sq ft</p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Service Type */}
          <div>
            <Label className="text-gray-300">Service Type</Label>
            <Select
              value={formData.serviceType}
              onValueChange={(value) => setFormData(prev => ({ ...prev, serviceType: value }))}
            >
              <SelectTrigger className="bg-slate-medium text-white border-gray-600">
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent className="bg-slate-medium border-gray-600">
                {CLEANING_SERVICE_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value} className="text-white hover:bg-slate-dark">
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Selection */}
          <div>
            <Label className="text-gray-300">Preferred Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal bg-slate-medium text-white border-gray-600"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-slate-dark border-gray-700">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="text-white"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Duration */}
          <div>
            <Label className="text-gray-300">Estimated Duration (hours)</Label>
            <Input
              type="number"
              placeholder="3"
              min="1"
              max="12"
              className="bg-slate-medium text-white border-gray-600"
              value={formData.duration}
              onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
            />
          </div>

          {/* Special Instructions */}
          <div>
            <Label className="text-gray-300">Special Instructions</Label>
            <Textarea
              placeholder="Any specific requirements or areas to focus on..."
              className="bg-slate-medium text-white border-gray-600"
              value={formData.specialInstructions}
              onChange={(e) => setFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
            />
          </div>

          {/* Price Display */}
          {formData.serviceType && (
            <div className="bg-slate-medium rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Estimated Cost:</span>
                <span className="text-topaz font-bold text-lg">
                  ${getServicePrice(formData.serviceType)}
                </span>
              </div>
            </div>
          )}

          <Button
            type="submit"
            className="w-full btn-topaz"
            disabled={createBookingMutation.isPending}
          >
            {createBookingMutation.isPending ? "Scheduling..." : "Confirm Booking"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
