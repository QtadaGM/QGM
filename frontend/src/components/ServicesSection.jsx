import React, { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'framer-motion';
import { Code, Bot, Palette, Settings, Shield, TrendingUp } from 'lucide-react';
import { mockServices } from '../mock';

// Lazy load Spline component
const Spline = React.lazy(() => import('@splinetool/react-spline'));

const iconMap = {
  Code,
  Bot,
  Palette,
  Settings,
  Shield,
  TrendingUp
};

export const ServicesSection = () => {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockServices.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-white hover:shadow-xl transition-all duration-300 group border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-red-100 rounded-xl group-hover:bg-red-600 transition-colors">
                        <IconComponent className="h-8 w-8 text-red-600 group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {t(`services.${service.key}.title`)}
                    </h3>
                    
                    <p className="text-red-600 font-semibold mb-4">
                      {t(`services.${service.key}.subtitle`)}
                    </p>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {t(`services.${service.key}.description`)}
                    </p>

                    {/* 3D Model Container */}
                    <div className="h-48 mb-6 bg-gradient-to-br from-gray-50 to-red-50 rounded-xl overflow-hidden relative">
                      <Suspense fallback={
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                        </div>
                      }>
                        <Spline 
                          scene={service.splineUrl}
                          style={{ width: '100%', height: '100%' }}
                        />
                      </Suspense>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <Badge 
                          key={idx}
                          variant="secondary"
                          className="bg-red-50 text-red-700 hover:bg-red-100"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};