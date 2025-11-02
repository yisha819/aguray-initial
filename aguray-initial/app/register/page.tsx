'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function RegisterPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phoneNum: "",
    services: [] as string[],
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, name: e.target.value });
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, age: e.target.value });
  };

  const handlePhoneNumChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, phoneNum: e.target.value });
  };

  // ✅ Step 1: show role selection first
 if (!selectedType) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md p-6 shadow-md text-center space-y-4">
                <CardHeader>
                    <CardTitle>Select Registration Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        className="w-full bg-green-500 hover:bg-green-700"
                        onClick={() => setSelectedType('patient')}
                    >
                        Register as Patient
                    </Button>
                    <Button
                        className="w-full bg-green-600 hover:bg-green-800"
                        onClick={() => setSelectedType('staff')}
                    >
                        Register as Clinic Staff
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
 }

 if (selectedType === 'patient') {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-full max-w-md p-6 shadow-md">
                <CardHeader>
                    <CardTitle className="text-center">Patient Account</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={handleNameChange}
                        placeholder="Enter your name"
                    /> 
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input
                            id="age"
                            type="number"
                            value={formData.age}
                            onChange={handleAgeChange}
                            placeholder="Enter your age"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phoneNum">Phone Number</Label>
                        <Input
                            id="phoneNum"
                            type="number"
                            value={formData.phoneNum}
                            onChange={handlePhoneNumChange}
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="space-y-3">
                        <Label>Services</Label>
                        <div className="p-4 rounded-lg border-2 border-green-600 bg-green-50 space-y-2"/>
                            <div>
                                <input type="checkbox id="general" />
                                <Label htmlFor="general" className="ml-2 text-green-700">
                                    General Consultation
                                </Label>
                            </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
 }
