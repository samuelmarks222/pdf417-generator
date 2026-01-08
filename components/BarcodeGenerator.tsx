"use client";

import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Info, CheckCircle, MapPin, Home, DollarSign, Cpu, User, Download } from "lucide-react";
import { jurisdictions } from "@/lib/jurisdictions";
import { calculateStateData, calculateDates } from "@/lib/calculators";

export default function BarcodeGenerator() {
  const [formData, setFormData] = useState({
    STATE: 'TX',
    IIN: '636015',
    NUMBER: '24253231',
    FIRSTNAME: 'John',
    LASTNAME: 'Doe',
    MIDDLENAME: 'Daniel',
    ADDRESS: '609 E Clare St',
    CITY: 'Beeville',
    ZIP: '781024321',
    CLASS: 'C',
    SEX: 'M',
    DONOR: 'No',
    DOB: '01151970',
    DOI: '08262021',
    DOE: '01152028',
    ICN: '10001846127',
    DD: '92334268049701405070',
    RESTRICTIONS: 'NONE',
    ENDORSEMENT: 'NONE',
    HEIGHT: '69',
    WEIGHT: '169',
    EYE: 'BRO',
    HAIR: 'BLK',
    SUFFIX: 'NONE',
    REALID: 'F'
  });

  const [barcodeUrl, setBarcodeUrl] = useState<string | null>(null);
  const [jpgUrl, setJpgUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    if (name === 'STATE') {
      const jur = jurisdictions.find(j => j.abbreviation === value);
      if (jur) {
        setFormData({ 
          ...formData, 
          STATE: value, 
          IIN: jur.iin 
        });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const generateBarcode = async () => {
    setLoading(true);
    try {
      // Generate PNG
      const pngResponse = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, format: 'png' }),
      });
      const pngBlob = await pngResponse.blob();
      setBarcodeUrl(URL.createObjectURL(pngBlob));

      // Generate JPG
      const jpgResponse = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, format: 'jpg' }),
      });
      const jpgBlob = await jpgResponse.blob();
      setJpgUrl(URL.createObjectURL(jpgBlob));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = (field: string) => {
    let updates = {};
    if (['NUMBER', 'ICN', 'DD'].includes(field)) {
      updates = calculateStateData(formData.STATE, field, formData);
    } else if (['DOB', 'DOI', 'DOE'].includes(field)) {
      updates = calculateDates(field, formData);
    }
    setFormData({ ...formData, ...updates });
  };

  const currentJurisdiction = jurisdictions.find(j => j.abbreviation === formData.STATE);

  return (
    <div className="min-h-screen bg-white font-mono text-[#212529]">
      {/* Navigation Bar */}
      <nav className="bg-[#212529] text-white p-3 flex items-center justify-between px-10">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tighter">PDF417.PRO</span>
          <div className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#" className="flex items-center gap-1 hover:text-white"><MapPin size={14} /> States</a>
            <a href="#" className="flex items-center gap-1 hover:text-white"><Home size={14} /> Main</a>
            <a href="#" className="flex items-center gap-1 hover:text-white"><DollarSign size={14} /> Pricing</a>
            <a href="#" className="flex items-center gap-1 hover:text-white"><Cpu size={14} /> MRZ</a>
            <a href="#" className="flex items-center gap-1 hover:text-white"><User size={14} /> Profile</a>
          </div>
        </div>
      </nav>

      <div className="container mx-auto py-8 px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-6">
          <h1 className="text-3xl mb-2">{currentJurisdiction?.name || 'Texas'}</h1>
          <p className="text-gray-600 flex items-center justify-center gap-2 text-sm">
            Rev. 02/23/2020 (0900) <span className="text-yellow-500">★</span>
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <Button variant="outline" size="sm" className="text-[10px] h-6 border-gray-300 px-2">Scandit <CheckCircle size={10} className="ml-1 text-gray-400" /></Button>
            <Button variant="outline" size="sm" className="text-[10px] h-6 border-yellow-400 bg-yellow-50 px-2">Show-Me ID <CheckCircle size={10} className="ml-1 text-yellow-500" /></Button>
            <Button variant="outline" size="sm" className="text-[10px] h-6 border-blue-400 px-2">Veriscan <CheckCircle size={10} className="ml-1 text-blue-500" /></Button>
          </div>
        </div>

        <Card className="border-gray-200 shadow-none bg-[#f8f9fa]">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-4">
              
              {/* Row 1 */}
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">DL Number</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('NUMBER')} />
                </div>
                <Input name="NUMBER" value={formData.NUMBER} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">First name</Label>
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" />
                </div>
                <Input name="FIRSTNAME" value={formData.FIRSTNAME} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">Last name</Label>
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" />
                </div>
                <Input name="LASTNAME" value={formData.LASTNAME} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">Middle name</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" />
                </div>
                <Input name="MIDDLENAME" value={formData.MIDDLENAME} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>

              {/* Row 2 */}
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">Address</Label>
                <Input name="ADDRESS" value={formData.ADDRESS} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">City</Label>
                <Input name="CITY" value={formData.CITY} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <Label className="text-xs font-normal">Zip code</Label>
                <Input name="ZIP" value={formData.ZIP} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <Label className="text-xs font-normal">DL Class</Label>
                <Input name="CLASS" value={formData.CLASS} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-1 space-y-1">
                <Label className="text-xs font-normal">Sex</Label>
                <Select onValueChange={(v) => handleSelectChange('SEX', v)} value={formData.SEX}>
                  <SelectTrigger className="h-8 text-sm bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="M">M</SelectItem>
                    <SelectItem value="F">F</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-1 space-y-1">
                <Label className="text-xs font-normal">Donor</Label>
                <Select onValueChange={(v) => handleSelectChange('DONOR', v)} value={formData.DONOR}>
                  <SelectTrigger className="h-8 text-sm bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="No">No</SelectItem>
                    <SelectItem value="Yes">Yes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Row 3 */}
              <div className="md:col-span-2 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">Birth date</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('DOB')} />
                </div>
                <Input name="DOB" value={formData.DOB} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">Issue date</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('DOI')} />
                </div>
                <Input name="DOI" value={formData.DOI} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">Expiry date</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('DOE')} />
                </div>
                <Input name="DOE" value={formData.DOE} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">DD</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('DD')} />
                </div>
                <Input name="DD" value={formData.DD} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <div className="flex items-center gap-1">
                  <Label className="text-xs font-normal">ICN</Label>
                  <Info size={12} className="text-gray-400" />
                  <Calculator size={12} className="cursor-pointer text-gray-600 hover:text-black" onClick={() => handleCalculate('ICN')} />
                </div>
                <Input name="ICN" value={formData.ICN} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>

              {/* Row 4 */}
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">Restrictions</Label>
                <Input name="RESTRICTIONS" value={formData.RESTRICTIONS} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">Endorsement</Label>
                <Input name="ENDORSEMENT" value={formData.ENDORSEMENT} onChange={handleChange} className="h-8 text-sm bg-white" />
              </div>
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">Height (in.)</Label>
                <div className="relative">
                  <Input name="HEIGHT" value={formData.HEIGHT} onChange={handleChange} className="h-8 text-sm bg-white pr-16" />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gray-400 bg-gray-50 px-1 border rounded">≈ 175 cm</span>
                </div>
              </div>
              <div className="md:col-span-3 space-y-1">
                <Label className="text-xs font-normal">Weight (lb.)</Label>
                <div className="relative">
                  <Input name="WEIGHT" value={formData.WEIGHT} onChange={handleChange} className="h-8 text-sm bg-white pr-16" />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gray-400 bg-gray-50 px-1 border rounded">≈ 76 kg</span>
                </div>
              </div>

              {/* Row 5 */}
              <div className="md:col-span-4 space-y-1">
                <Label className="text-xs font-normal">Eye (ANSI D-20)</Label>
                <Select onValueChange={(v) => handleSelectChange('EYE', v)} value={formData.EYE}>
                  <SelectTrigger className="h-8 text-sm bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BLK">BLK (Black)</SelectItem>
                    <SelectItem value="BRO">BRO (Brown)</SelectItem>
                    <SelectItem value="BLU">BLU (Blue)</SelectItem>
                    <SelectItem value="GRN">GRN (Green)</SelectItem>
                    <SelectItem value="HAZ">HAZ (Hazel)</SelectItem>
                    <SelectItem value="GRY">GRY (Gray)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-4 space-y-1">
                <Label className="text-xs font-normal">Hair (ANSI D-20)</Label>
                <Select onValueChange={(v) => handleSelectChange('HAIR', v)} value={formData.HAIR}>
                  <SelectTrigger className="h-8 text-sm bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BLK">BLK (Black)</SelectItem>
                    <SelectItem value="BRO">BRO (Brown)</SelectItem>
                    <SelectItem value="BLD">BLD (Blonde)</SelectItem>
                    <SelectItem value="RED">RED (Red)</SelectItem>
                    <SelectItem value="GRY">GRY (Gray)</SelectItem>
                    <SelectItem value="WHI">WHI (White)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-4 space-y-1">
                <Label className="text-xs font-normal">Name Suffix</Label>
                <Select onValueChange={(v) => handleSelectChange('SUFFIX', v)} value={formData.SUFFIX}>
                  <SelectTrigger className="h-8 text-sm bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NONE">NONE</SelectItem>
                    <SelectItem value="JR">JR</SelectItem>
                    <SelectItem value="SR">SR</SelectItem>
                    <SelectItem value="I">I</SelectItem>
                    <SelectItem value="II">II</SelectItem>
                    <SelectItem value="III">III</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>

            <div className="mt-8 flex justify-center">
              <Button onClick={generateBarcode} disabled={loading} className="bg-[#0d6efd] hover:bg-[#0b5ed7] px-10 h-9 text-sm font-bold">
                {loading ? "Generating..." : "Create"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Jurisdiction Selector */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <Label className="mb-2 block text-center text-xs text-gray-500">Change Jurisdiction</Label>
          <Select onValueChange={(v) => handleSelectChange('STATE', v)} value={formData.STATE}>
            <SelectTrigger className="w-full max-w-xs mx-auto h-7 text-[10px] bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              {jurisdictions.map((j) => (
                <SelectItem key={j.abbreviation} value={j.abbreviation}>
                  {j.name} ({j.abbreviation})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {barcodeUrl && (
          <Card className="mt-6 border-green-200 bg-green-50 shadow-none">
            <CardContent className="flex flex-col items-center p-6">
              <img src={barcodeUrl} alt="Generated Barcode" className="max-w-full h-auto shadow-sm border border-white" />
              <div className="flex gap-4 mt-4">
                <Button variant="outline" size="sm" className="text-xs flex items-center gap-2" onClick={() => {
                  const link = document.createElement('a');
                  link.href = barcodeUrl;
                  link.download = 'barcode.png';
                  link.click();
                }}>
                  <Download size={14} /> Download PNG
                </Button>
                {jpgUrl && (
                  <Button variant="outline" size="sm" className="text-xs flex items-center gap-2" onClick={() => {
                    const link = document.createElement('a');
                    link.href = jpgUrl;
                    link.download = 'barcode.jpg';
                    link.click();
                  }}>
                    <Download size={14} /> Download JPG
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
