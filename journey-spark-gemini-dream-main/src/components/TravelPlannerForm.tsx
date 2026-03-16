
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Calendar, DollarSign, Users, Heart, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import TravelItinerary from './TravelItinerary';
import TravelChat from './TravelChat';

interface TravelPlan {
  itinerary: string;
  recommendations: string;
  budget_breakdown: string;
  tips: string;
}

const GEMINI_API_KEY = 'AIzaSyCDf9oZLlbpBwSpIEco_--bNb8qWCYSxNY';

const TravelPlannerForm = () => {
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    travelers: '',
    interests: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateTravelPlan = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.source || !formData.destination || !formData.startDate || !formData.endDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    try {
      const duration = Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24));
      
      const prompt = `Create a detailed travel plan for:
Source: ${formData.source}
Destination: ${formData.destination}
Duration: ${duration} days (${formData.startDate} to ${formData.endDate})
Budget: ₹${formData.budget} (Indian Rupees)
Number of travelers: ${formData.travelers}
Interests: ${formData.interests}

IMPORTANT: You MUST respond with ONLY a valid JSON object, no markdown, no code fences, no extra text. The JSON must have exactly these 4 keys with string values using newlines for formatting:

{"itinerary":"Day 1: ...\\nDay 2: ...","recommendations":"1. Place...\\n2. Place...","budget_breakdown":"Accommodation: ₹...\\nFood: ₹...","tips":"1. Tip...\\n2. Tip..."}

Each value should be a detailed plain text string using \\n for line breaks and ** for bold text. Make it detailed and practical. All amounts in Indian Rupees (₹).`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192,
          }
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      const generatedText = data.candidates[0].content.parts[0].text;
      
      // Try to parse JSON from the response
      let parsedPlan: TravelPlan;
      try {
        // Extract JSON from the response if it's wrapped in markdown
        const jsonMatch = generatedText.match(/```json\n([\s\S]*?)\n```/) || generatedText.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : generatedText;
        parsedPlan = JSON.parse(jsonString);
      } catch (parseError) {
        // If JSON parsing fails, create a structured response
        parsedPlan = {
          itinerary: generatedText,
          recommendations: "Generated travel plan includes comprehensive recommendations",
          budget_breakdown: "Budget considerations included in the main itinerary",
          tips: "Practical travel tips provided within the plan"
        };
      }
      
      setTravelPlan(parsedPlan);
      toast.success('Travel plan generated successfully!');
      
    } catch (error) {
      console.error('Error generating travel plan:', error);
      toast.error('Failed to generate travel plan. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-t-lg">
          <CardTitle className="text-2xl flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Plan Your Perfect Trip
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={generateTravelPlan} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Source */}
              <div className="space-y-2">
                <Label htmlFor="source" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  From *
                </Label>
                <Input
                  id="source"
                  name="source"
                  placeholder="Your starting city"
                  value={formData.source}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Destination */}
              <div className="space-y-2">
                <Label htmlFor="destination" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  To *
                </Label>
                <Input
                  id="destination"
                  name="destination"
                  placeholder="Your destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Start Date */}
              <div className="space-y-2">
                <Label htmlFor="startDate" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-green-500" />
                  Start Date *
                </Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* End Date */}
              <div className="space-y-2">
                <Label htmlFor="endDate" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-green-500" />
                  End Date *
                </Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <Label htmlFor="budget" className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  Budget (INR)
                </Label>
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  placeholder="e.g., 50000"
                  value={formData.budget}
                  onChange={handleInputChange}
                />
              </div>

              {/* Number of Travelers */}
              <div className="space-y-2">
                <Label htmlFor="travelers" className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  Travelers
                </Label>
                <Input
                  id="travelers"
                  name="travelers"
                  type="number"
                  placeholder="e.g., 2"
                  value={formData.travelers}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-2">
              <Label htmlFor="interests" className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                Interests & Preferences
              </Label>
              <Textarea
                id="interests"
                name="interests"
                placeholder="e.g., museums, adventure sports, local cuisine, nightlife, nature, photography..."
                value={formData.interests}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white font-semibold py-3 text-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating Your Perfect Trip...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Travel Plan
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Travel Itinerary */}
      {travelPlan && <TravelItinerary travelPlan={travelPlan} />}

      {/* Travel Chat - Only show after travel plan is generated */}
      {travelPlan && <TravelChat travelPlan={travelPlan} formData={formData} />}
    </div>
  );
};

export default TravelPlannerForm;
