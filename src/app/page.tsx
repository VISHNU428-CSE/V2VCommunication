'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import './i18n';
import { Send, Zap, Activity, MapPin, Rss, FileText } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function HomePage() {
  const { t } = useTranslation();

  const features = [
    {
      title: t('nav_send_alert'),
      description: t('send_alert_card_description'),
      href: '/send-alert',
      icon: <Send className="w-8 h-8 mb-4 text-primary" />,
    },
    {
      title: t('nav_quick_alert'),
      description: t('quick_alert_card_description'),
      href: '/quick-alert',
      icon: <Zap className="w-8 h-8 mb-4 text-primary" />,
    },
    {
      title: t('nav_accelerometer'),
      description: t('accelerometer_card_description'),
      href: '/accelerometer',
      icon: <Activity className="w-8 h-8 mb-4 text-primary" />,
    },
    {
      title: t('nav_nearby_places'),
      description: t('nearby_places_card_description'),
      href: '/nearby-places',
      icon: <MapPin className="w-8 h-8 mb-4 text-primary" />,
    },
    {
      title: t('nav_live_feed'),
      description: t('live_feed_card_description'),
      href: '/live-feed',
      icon: <Rss className="w-8 h-8 mb-4 text-primary" />,
    },
    {
      title: t('nav_notes'),
      description: t('notes_card_description'),
      href: '/notes',
      icon: <FileText className="w-8 h-8 mb-4 text-primary" />,
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-12">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="text-center space-y-3">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase italic text-primary">
          {t('app_title')}
        </h1>
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
          {t('app_description')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href} passHref>
            <Card className="flex flex-col h-full hover:border-primary/80 hover:shadow-lg transition-all duration-300 ease-in-out group">
              <CardHeader className="flex-col items-start">
                {feature.icon}
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
