
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Calendar, DollarSign, Lightbulb, Star } from 'lucide-react';

interface TravelPlan {
  itinerary: string;
  recommendations: string;
  budget_breakdown: string;
  tips: string;
}

interface TravelItineraryProps {
  travelPlan: TravelPlan;
}

const TravelItinerary: React.FC<TravelItineraryProps> = ({ travelPlan }) => {
  const formatContent = (content: string | undefined | null) => {
    // Handle cases where content is not a string
    if (!content || typeof content !== 'string') {
      return <p className="text-gray-500 italic">No content available</p>;
    }

    return content.split('\n').map((line, index) => {
      const trimmedLine = line.trim();
      
      if (!trimmedLine) {
        return <br key={index} />;
      }
      
      // Headers
      if (trimmedLine.startsWith('###')) {
        return (
          <h3 key={index} className="text-lg font-semibold text-gray-800 mt-4 mb-2">
            {trimmedLine.replace('###', '').trim()}
          </h3>
        );
      }
      
      if (trimmedLine.startsWith('##')) {
        return (
          <h2 key={index} className="text-xl font-semibold text-gray-800 mt-4 mb-2">
            {trimmedLine.replace('##', '').trim()}
          </h2>
        );
      }
      
      if (trimmedLine.startsWith('#')) {
        return (
          <h1 key={index} className="text-2xl font-bold text-gray-800 mt-4 mb-2">
            {trimmedLine.replace('#', '').trim()}
          </h1>
        );
      }
      
      // Bold text
      if (trimmedLine.includes('**')) {
        const parts = trimmedLine.split('**');
        return (
          <p key={index} className="mb-2 leading-relaxed">
            {parts.map((part, partIndex) => 
              partIndex % 2 === 1 ? 
                <strong key={partIndex} className="font-semibold">{part}</strong> : 
                part
            )}
          </p>
        );
      }
      
      // List items
      if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
        return (
          <li key={index} className="ml-4 mb-1 leading-relaxed list-disc">
            {trimmedLine.replace(/^[*-]\s/, '')}
          </li>
        );
      }
      
      // Numbered lists
      if (/^\d+\.\s/.test(trimmedLine)) {
        return (
          <li key={index} className="ml-4 mb-1 leading-relaxed list-decimal">
            {trimmedLine.replace(/^\d+\.\s/, '')}
          </li>
        );
      }
      
      // Regular paragraphs
      return (
        <p key={index} className="mb-2 leading-relaxed">
          {trimmedLine}
        </p>
      );
    });
  };

  return (
    <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-t-lg">
        <CardTitle className="text-2xl flex items-center gap-2">
          <Star className="w-6 h-6" />
          Your AI-Generated Travel Plan
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-4 rounded-none border-b">
            <TabsTrigger value="itinerary" className="flex items-center gap-2 py-3">
              <Calendar className="w-4 h-4" />
              Itinerary
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="flex items-center gap-2 py-3">
              <MapPin className="w-4 h-4" />
              Places
            </TabsTrigger>
            <TabsTrigger value="budget" className="flex items-center gap-2 py-3">
              <DollarSign className="w-4 h-4" />
              Budget
            </TabsTrigger>
            <TabsTrigger value="tips" className="flex items-center gap-2 py-3">
              <Lightbulb className="w-4 h-4" />
              Tips
            </TabsTrigger>
          </TabsList>

          <TabsContent value="itinerary" className="p-6 space-y-4">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-500" />
                Day-by-Day Itinerary
              </h3>
              <div className="text-gray-700 space-y-2">
                {formatContent(travelPlan.itinerary)}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="p-6 space-y-4">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                Recommended Places & Experiences
              </h3>
              <div className="text-gray-700 space-y-2">
                {formatContent(travelPlan.recommendations)}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="budget" className="p-6 space-y-4">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-500" />
                Budget Breakdown
              </h3>
              <div className="text-gray-700 space-y-2">
                {formatContent(travelPlan.budget_breakdown)}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tips" className="p-6 space-y-4">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-500" />
                Local Tips & Insights
              </h3>
              <div className="text-gray-700 space-y-2">
                {formatContent(travelPlan.tips)}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TravelItinerary;
