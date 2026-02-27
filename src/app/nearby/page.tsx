'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Fuel, Hospital, Car, Bike, MapPin as MapPinIcon, ClipboardList } from 'lucide-react';

type PlaceType = 'petrol station' | 'hospital' | 'car repair' | 'bike repair' | 'summary';

const staticData = {
  'petrol station': {
    title: 'Petrol Bunks (Fuel Stations)',
    description: '✅ Petrol bunk count (approx. within 5 km): 9',
    places: [
      { name: 'Hindustan Petroleum Corporation Limited', type: 'Gas station, Manachanallur Rd' },
      { name: 'IndianOil', type: 'Petrol station, Marudhur' },
      { name: 'Jio-bp', type: 'Fuel station, NH45 Irungalur' },
      { name: 'Hindustan Petroleum Corporation Limited', type: 'Filling station, Samayapuram' },
      { name: 'LRS Filling Station', type: 'Fuel station, Samayapuram' },
      { name: 'Hindustan Petroleum Corporation Limited', type: 'Petrol pump, Manachanallur' },
      { name: 'IndianOil', type: 'Poonampalayam petrol pump' },
      { name: 'Bharat Petroleum - Mani Service', type: 'Petrol station, Manachanallur' },
      { name: 'Nayara Petrol Pump G.M.oil Agency', type: 'Nearby petrol pump' }
    ],
    note: 'Note: Some stations like Bharat Petroleum, Petrol Pump -Pari Fuel Filling Service, Bharat Petroleum, Bharat Petroleum Petrol CNG Pump , BP TRICHY CITY, Essar are nearby but slightly beyond the strict 5 km circle from 621112. SBM Transport'
  },
  'hospital': {
    title: 'Hospitals & Healthcare Facilities',
    description: '✅ Healthcare facilities count (approx. within 5 km): 11',
    places: [
        { name: 'Trichy SRM Medical College Hospital & Research Centre', type: 'Major hospital' },
        { name: 'Trichy SRM Medical College Hospital & Research Centre - Emergency', type: 'Emergency care' },
        { name: 'Baby hospital', type: 'Maternity / child care' },
        { name: 'T.M.K. Hospital', type: 'Local hospital' },
        { name: 'Govt primary healthcare center', type: 'Public health centre' },
        { name: 'SRM Urban Health Training Centre', type: 'Clinic/health training unit' },
        { name: 'Annai Hospital', type: 'Community hospital' },
        { name: 'Silverline Hospital', type: 'Hospital near Palur' },
        { name: 'Srinivasan Super Speciality Hospital', type: 'Specialty care' },
        { name: 'Srinivasan Medical College And Hospital', type: 'Medical college hospital' },
        { name: 'Samayapuram Main Rd Medical Center', type: 'Local medical centre' }
    ]
  },
  'car repair': {
      title: 'Car & Vehicle Repair Shops',
      description: '✅ Car repair & service count (approx. within 5 km): 13',
      places: [
        { name: 'Amman Auto service', type: 'Auto service' },
        { name: 'ARN Motors', type: 'Auto repair shop' },
        { name: 'Sri Siyamaladevi Auto Works', type: 'Auto works' },
        { name: 'Pattayee motors', type: 'Auto repair' },
        { name: 'Sri Sakthi Maruthi Workshop', type: 'Auto repair' },
        { name: 'VINAYAGA AUTO GARAGE', type: 'Auto garage' },
        { name: 'S.B.S Car Fixers', type: 'Mechanic / car fix' },
        { name: 'RVS Car Workshop', type: 'Car workshop' },
        { name: 'ARG Car Painting and Tinkering Workshop', type: 'Tinkering & paint' },
        { name: 'Akash Auto Diesel Works', type: 'Auto body' },
        { name: 'Amutham Auto Works', type: 'Auto repair' },
        { name: 'Senthilandvar auto service', type: 'Auto service' },
        { name: 'Sri Siva Cars – Maruti Suzuki Genuine Service Station', type: 'Car service (slightly at edge)' }
      ]
  },
  'bike repair': {
      title: 'Bike / Two-Wheeler Repair Services',
      description: '✅ Dedicated two-wheeler repair count (approx. within 5 km): 1',
      places: [
        { name: 'Chinna complex', type: 'Motorcycle repair shop' }
      ],
      note: 'Within this radius, many car repair garages also service bikes. The main dedicated bike repair shop listed within this area is: Chinna complex. Many car garages above also do bike servicing; dedicated motorcycle repair listings are fewer. Justdial'
  },
  'summary': {
    title: 'Summary',
    description: 'Summary (approx within 5 km of 621112)',
    summaryData: [
        { category: 'Petrol Bunks', count: 9 },
        { category: 'Hospitals / Healthcare', count: 11 },
        { category: 'Car Repair & Service', count: 13 },
        { category: 'Bike Repair Shops', count: 1 }
    ],
    places: []
  }
};

const placeTypes: { name: PlaceType; icon: React.ElementType }[] = [
  { name: 'petrol station', icon: Fuel },
  { name: 'hospital', icon: Hospital },
  { name: 'car repair', icon: Car },
  { name: 'bike repair', icon: Bike },
  { name: 'summary', icon: ClipboardList },
];

export default function NearbyPage() {
  const [openCategory, setOpenCategory] = useState<PlaceType | null>(null);

  const handleFindClick = (category: PlaceType) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
      <div className="w-full max-w-7xl mx-auto space-y-8 p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Nearby Places</h1>
          <p className="text-muted-foreground">Find essential services near your location.</p>
        </div>

        <div className="space-y-4">
            {placeTypes.map(({ name, icon: Icon }) => {
                const data = staticData[name];
                const isOpen = openCategory === name;

                return (
                    <Card key={name}>
                        <CardHeader className="flex flex-row items-start justify-between">
                            <div>
                                <div className="flex items-center gap-3">
                                    <Icon className="h-6 w-6 text-accent" />
                                    <CardTitle>{data.title}</CardTitle>
                                </div>
                                <CardDescription className="pt-2">{data.description}</CardDescription>
                            </div>
                            <Button onClick={() => handleFindClick(name)} className="ml-4">
                                {isOpen ? 'Hide' : 'Find'}
                            </Button>
                        </CardHeader>
                        {isOpen && (
                             name === 'summary' ? (
                                <CardContent>
                                    <div className="space-y-3">
                                        <div className="flex font-semibold">
                                            <div className="w-2/3">Category</div>
                                            <div className="w-1/3 text-center">Approx Count</div>
                                        </div>
                                        {(data as any).summaryData.map((item:any, index:number) => (
                                            <div key={index} className="flex items-center">
                                                <div className="w-2/3">{item.category}</div>
                                                <div className="w-1/3 text-center">{item.count}</div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                             ) : (
                                <CardContent>
                                    <div className="space-y-3">
                                        {data.places.map((place, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                            <MapPinIcon className="h-4 w-4 mt-1 text-muted-foreground shrink-0" />
                                            <div className="flex-1">
                                                <p className="font-semibold">{place.name}</p>
                                                <p className="text-sm text-muted-foreground">{place.type}</p>
                                            </div>
                                            </div>
                                        ))}
                                    </div>
                                    {data.note && <p className="text-sm text-muted-foreground pt-4">{data.note}</p>}
                                </CardContent>
                             )
                        )}
                    </Card>
                )
            })}
        </div>
      </div>
  );
}
