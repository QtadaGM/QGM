import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from './ui/card';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Star } from 'lucide-react';
import { mockStats } from '../mock';

export const AboutSection = () => {
  const { t } = useTranslation();

  const statsData = [
    {
      icon: Award,
      value: `${mockStats.projectsCompleted}+`,
      label: t('about.stats.projects'),
      color: 'text-red-600'
    },
    {
      icon: Users,
      value: `${mockStats.happyClients}+`,
      label: t('about.stats.clients'),
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      value: `${mockStats.yearsExperience}+`,
      label: t('about.stats.years'),
      color: 'text-green-600'
    },
    {
      icon: Star,
      value: `${mockStats.teamMembers}+`,
      label: t('about.stats.team'),
      color: 'text-purple-600'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t('about.title')}
            </h2>
            <p className="text-xl text-red-600 font-semibold mb-6">
              {t('about.subtitle')}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {t('about.description')}
            </p>

            {/* Company Details */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Legal Information</h3>
              <div className="space-y-2 text-gray-600">
                <p><span className="font-semibold">Company:</span> QTADA GM LLC</p>
                <p><span className="font-semibold">Registration #:</span> 0008011861</p>
                <p><span className="font-semibold">Location:</span> Albuquerque, New Mexico, US</p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {statsData.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-shadow bg-white border-0 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-gray-100 rounded-full">
                        <stat.icon className={`h-8 w-8 ${stat.color}`} />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};