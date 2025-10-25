"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";
import React from "react";

export default function LocationPage() {
  const address = "Cheezious, Faisal Town, Lahore";

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Our Location</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Find our main hub and partner restaurants in your area.
        </p>
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Card className="h-[60vh] w-full">
              <CardContent className="p-0 h-full w-full rounded-lg overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.9420245226243!2d74.30592327469422!3d31.47078094959201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190300397e61e5%3A0x698cea0210a9813d!2sCheezious%20Faisal%20Town!5e0!3m2!1sen!2s!4v1761407027081!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>FoodieFast HQ</CardTitle>
              <CardDescription>Our central operations hub.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div className="text-muted-foreground">
                  <p className="font-semibold text-foreground">Address</p>
                  <p>{address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1" />
                <div className="text-muted-foreground">
                  <p className="font-semibold text-foreground">Working Hours</p>
                  <p>Mon - Sun: 10:00 AM - 11:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
