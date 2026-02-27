
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { BellRing, BellOff, Volume2, User, Car, MapPin, Loader2, Moon, Sun, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUser, useFirestore, useDoc, useMemoFirebase, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { UserProfile } from '@/lib/types';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';


export default function SettingsPage() {
  const { t } = useTranslation();
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [driverName, setDriverName] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [collisionDetectionEnabled, setCollisionDetectionEnabled] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setVoiceEnabled(localStorage.getItem('voiceAlertsEnabled') === 'true');
      setLocationEnabled(localStorage.getItem('locationEnabled') === 'true');
      setCollisionDetectionEnabled(localStorage.getItem('collisionDetectionEnabled') === 'true');
      setIsDarkMode(localStorage.getItem('theme') === 'dark');
    }
  }, []);

  useEffect(() => {
    if (userProfile) {
      setDriverName(userProfile.driverName || '');
      setVehicleNumber(userProfile.vehicleNumber || '');
    }
  }, [userProfile]);

  const handleVoiceToggle = (enabled: boolean) => {
    setVoiceEnabled(enabled);
    if (typeof window !== 'undefined') {
      localStorage.setItem('voiceAlertsEnabled', String(enabled));
      window.dispatchEvent(new Event('storage'));
      toast({ title: `Voice alerts ${enabled ? 'enabled' : 'disabled'}.` });
    }
  };

  const handleDarkModeToggle = (enabled: boolean) => {
    setIsDarkMode(enabled);
    if (typeof window !== 'undefined') {
      const theme = enabled ? 'dark' : 'light';
      localStorage.setItem('theme', theme);
      if (enabled) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      toast({ title: `${enabled ? 'Dark' : 'Light'} mode activated.` });
    }
  };

  const handleLocationToggle = (enabled: boolean) => {
    setLocationEnabled(enabled);
    if (typeof window !== 'undefined') {
      localStorage.setItem('locationEnabled', String(enabled));
      window.dispatchEvent(new Event('storage'));
      toast({ title: `Location sharing ${enabled ? 'enabled' : 'disabled'}.` });
    }
  };

  const handleCollisionToggle = async (enabled: boolean) => {
    if (enabled && typeof DeviceMotionEvent !== 'undefined' && (DeviceMotionEvent as any).requestPermission) {
      try {
        const permission = await (DeviceMotionEvent as any).requestPermission();
        if (permission !== 'granted') {
          toast({ variant: 'destructive', title: 'Permission Denied', description: 'Motion sensor access is required for collision detection.' });
          return;
        }
      } catch (e) {
        console.error('Permission request failed', e);
      }
    }
    
    setCollisionDetectionEnabled(enabled);
    if (typeof window !== 'undefined') {
      localStorage.setItem('collisionDetectionEnabled', String(enabled));
      window.dispatchEvent(new Event('storage'));
      toast({ title: `Collision detection ${enabled ? 'enabled' : 'disabled'}.` });
    }
  };
  
  const handleInfoSave = async () => {
    if (!user || !firestore || !userProfileRef) {
        toast({ variant: 'destructive', title: 'You must be logged in to save your profile.'});
        return;
    }
    setIsSaving(true);
    const profileData = { driverName, vehicleNumber };

    setDoc(userProfileRef, profileData, { merge: true }).then(() => {
        toast({ title: 'Profile Saved', description: 'Your driver information has been updated.' });
    }).catch(e => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: userProfileRef.path,
            operation: 'update',
            requestResourceData: profileData,
          }));
    }).finally(() => {
        setIsSaving(false);
    })
  };

  return (
      <div className="w-full max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold tracking-tight">{t('settings_title')}</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>{t('driver_profile_title')}</CardTitle>
            <CardDescription>{t('driver_profile_description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="driver-name">{t('driver_name_label')}</Label>
              <div className="flex items-center gap-2">
                <User className="text-muted-foreground" />
                <Input 
                  id="driver-name" 
                  placeholder={t('driver_name_placeholder')}
                  value={driverName} 
                  onChange={(e) => setDriverName(e.target.value)}
                  disabled={isProfileLoading || isSaving}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicle-number">{t('vehicle_number_label')}</Label>
              <div className="flex items-center gap-2">
                <Car className="text-muted-foreground" />
                <Input 
                  id="vehicle-number" 
                  placeholder={t('vehicle_number_placeholder')}
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                  disabled={isProfileLoading || isSaving} 
                />
              </div>
            </div>
            <Button onClick={handleInfoSave} disabled={isProfileLoading || isSaving || !user}>
                {isSaving ? <Loader2 className="animate-spin" /> : t('save_profile_button')}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('safety_features_title')}</CardTitle>
            <CardDescription>{t('safety_features_description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                <Activity className={collisionDetectionEnabled ? "text-primary" : "text-muted-foreground"} />
                <div>
                  <Label htmlFor="collision-detection" className="cursor-pointer">{t('collision_detection_title')}</Label>
                  <p className="text-xs text-muted-foreground">{t('collision_detection_setting_description')}</p>
                </div>
              </div>
              <Switch
                id="collision-detection"
                checked={collisionDetectionEnabled}
                onCheckedChange={handleCollisionToggle}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                 <MapPin className={locationEnabled ? "text-primary" : "text-muted-foreground"} />
                 <div>
                    <Label htmlFor="location-sharing" className="cursor-pointer">{t('location_sharing_title')}</Label>
                    <p className="text-xs text-muted-foreground">{t('location_sharing_description')}</p>
                 </div>
              </div>
              <Switch
                id="location-sharing"
                checked={locationEnabled}
                onCheckedChange={handleLocationToggle}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('appearance_sound_title')}</CardTitle>
            <CardDescription>{t('appearance_sound_description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
                <Label>{t('language_label')}</Label>
                <LanguageSwitcher />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                {isDarkMode ? <Moon className="text-primary" /> : <Sun className="text-accent" />}
                <div>
                  <Label htmlFor="dark-mode" className="cursor-pointer">{t('dark_mode_label')}</Label>
                </div>
              </div>
              <Switch
                id="dark-mode"
                checked={isDarkMode}
                onCheckedChange={handleDarkModeToggle}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center space-x-3">
                {voiceEnabled ? <BellRing className="text-primary" /> : <BellOff className="text-muted-foreground" />}
                <div>
                  <Label htmlFor="voice-alerts" className="cursor-pointer">{t('voice_alerts_label')}</Label>
                </div>
              </div>
              <Switch
                id="voice-alerts"
                checked={voiceEnabled}
                onCheckedChange={handleVoiceToggle}
              />
            </div>
            <Button variant="outline" className="w-full" onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance('Voice alerts active.'));
            }} disabled={!voiceEnabled}>
              <Volume2 className="mr-2 h-4 w-4" /> {t('test_voice_button')}
            </Button>
          </CardContent>
        </Card>
      </div>
  );
}
