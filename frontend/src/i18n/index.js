import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: "Home",
        services: "Services", 
        about: "About",
        contact: "Contact",
        clientArea: "Client Area"
      },
      // Hero Section
      hero: {
        title: "Digital Solutions That Transform Your Business",
        subtitle: "From innovative mobile apps to AI-powered automation, we deliver cutting-edge technology solutions that drive growth and efficiency.",
        cta: "Start Your Project",
        cta2: "View Our Work"
      },
      // Services
      services: {
        title: "Our Services",
        subtitle: "Comprehensive digital solutions tailored to your business needs",
        development: {
          title: "Development",
          subtitle: "Mobile | Web | Desktop",
          description: "Custom applications built with cutting-edge technologies to bring your vision to life."
        },
        automation: {
          title: "Automation & AI",
          subtitle: "Smart Solutions",
          description: "Intelligent automation and AI solutions to streamline your business processes."
        },
        design: {
          title: "Design",
          subtitle: "UI/UX | Branding",
          description: "Beautiful, user-centered designs that engage and convert your audience."
        },
        itSupport: {
          title: "IT Support",
          subtitle: "Maintenance & Support",
          description: "Reliable technical support and maintenance to keep your systems running smoothly."
        },
        cybersecurity: {
          title: "Cybersecurity",
          subtitle: "Protection & Security",
          description: "Comprehensive security solutions to protect your digital assets and data."
        },
        business: {
          title: "Business Development",
          subtitle: "Strategy & Analysis",
          description: "Strategic insights and analysis to accelerate your business growth."
        }
      },
      // About
      about: {
        title: "About QGM",
        subtitle: "Your trusted partner in digital transformation",
        description: "QTADA GM LLC is a leading digital solutions company based in Albuquerque, New Mexico. We specialize in creating innovative technology solutions that help businesses thrive in the digital age.",
        stats: {
          projects: "500+ Projects Completed",
          clients: "200+ Happy Clients", 
          years: "5+ Years Experience",
          team: "Expert Team"
        }
      },
      // Contact
      contact: {
        title: "Get in Touch",
        subtitle: "Ready to start your next project? Let's discuss how we can help.",
        form: {
          name: "Full Name",
          email: "Email Address",
          phone: "Phone Number",
          service: "Service Needed",
          message: "Project Details",
          submit: "Send Message"
        },
        info: {
          address: "8206 Louisiana BLVD Ste NE, Albuquerque, NM 87113, US",
          phone: "+974 3047 6226",
          email: "info@qtadagm.com",
          registration: "Registration #0008011861"
        }
      },
      // Footer
      footer: {
        company: "QTADA GM LLC",
        rights: "All rights reserved",
        social: "Follow Us"
      }
    }
  },
  ar: {
    translation: {
      // Navigation
      nav: {
        home: "الرئيسية",
        services: "الخدمات",
        about: "من نحن", 
        contact: "اتصل بنا",
        clientArea: "منطقة العملاء"
      },
      // Hero Section
      hero: {
        title: "حلول رقمية تحول أعمالك",
        subtitle: "من التطبيقات المبتكرة للهواتف المحمولة إلى الأتمتة المدعومة بالذكاء الاصطناعي، نقدم حلول تقنية متطورة تحفز النمو والكفاءة.",
        cta: "ابدأ مشروعك",
        cta2: "اطلع على أعمالنا"
      },
      // Services
      services: {
        title: "خدماتنا",
        subtitle: "حلول رقمية شاملة مصممة لتلبية احتياجات عملك",
        development: {
          title: "التطوير",
          subtitle: "الهاتف المحمول | الويب | سطح المكتب",
          description: "تطبيقات مخصصة مبنية بأحدث التقنيات لتحقيق رؤيتك."
        },
        automation: {
          title: "الأتمتة والذكاء الاصطناعي",
          subtitle: "حلول ذكية",
          description: "حلول الأتمتة الذكية والذكاء الاصطناعي لتبسيط عمليات عملك."
        },
        design: {
          title: "التصميم",
          subtitle: "واجهة المستخدم | الهوية التجارية",
          description: "تصاميم جميلة تركز على المستخدم تجذب وتحول جمهورك."
        },
        itSupport: {
          title: "الدعم التقني",
          subtitle: "الصيانة والدعم",
          description: "دعم تقني موثوق وصيانة للحفاظ على أنظمتك تعمل بسلاسة."
        },
        cybersecurity: {
          title: "الأمن السيبراني",
          subtitle: "الحماية والأمان",
          description: "حلول أمنية شاملة لحماية أصولك الرقمية وبياناتك."
        },
        business: {
          title: "تطوير الأعمال",
          subtitle: "الاستراتيجية والتحليل", 
          description: "رؤى استراتيجية وتحليل لتسريع نمو عملك."
        }
      },
      // About
      about: {
        title: "حول QGM",
        subtitle: "شريكك الموثوق في التحول الرقمي",
        description: "شركة QTADA GM LLC هي شركة رائدة في الحلول الرقمية مقرها في البوكيرك، نيو مكسيكو. نحن متخصصون في إنشاء حلول تقنية مبتكرة تساعد الشركات على الازدهار في العصر الرقمي.",
        stats: {
          projects: "+500 مشروع مكتمل",
          clients: "+200 عميل سعيد",
          years: "+5 سنوات خبرة", 
          team: "فريق خبير"
        }
      },
      // Contact
      contact: {
        title: "تواصل معنا",
        subtitle: "مستعد لبدء مشروعك التالي؟ دعنا نناقش كيف يمكننا المساعدة.",
        form: {
          name: "الاسم الكامل",
          email: "عنوان البريد الإلكتروني",
          phone: "رقم الهاتف",
          service: "الخدمة المطلوبة",
          message: "تفاصيل المشروع",
          submit: "إرسال الرسالة"
        },
        info: {
          address: "8206 Louisiana BLVD Ste NE, Albuquerque, NM 87113, US",
          phone: "+974 3047 6226",
          email: "info@qtadagm.com",
          registration: "رقم التسجيل #0008011861"
        }
      },
      // Footer
      footer: {
        company: "QTADA GM LLC",
        rights: "جميع الحقوق محفوظة",
        social: "تابعنا"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;