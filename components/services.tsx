"use client"

import { 
  FileText, 
  Stamp, 
  Building2, 
  Plane, 
  Heart,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const icons = [FileText, Stamp, Building2, Plane, Heart]

const servicesData = {
  fa: [
    {
      title: "ترجمه رسمی مدارک",
      description: "ترجمه رسمی کلیه مدارک تحصیلی، شخصی و تجاری",
      features: ["فارسی", "آلمانی", "انگلیسی", "فرانسوی", "ایتالیایی", "ارمنی"],
    },
    {
      title: "مهر آپوستیل",
      description: "انجام امور مهر آپوستیل وزارتخانه‌ها",
      features: ["وزارت دادگستری", "امور خارجه", "سفارتها"],
    },
    {
      title: "ثبت شرکت",
      description: "ثبت شرکت و انجام تمام امور وابسته",
      features: ["سوشال کد", "افتتاح حساب", "تعیین حسابدار", "کارت اقامت"],
    },
    {
      title: "مشاوره مهاجرت",
      description: "مشاوره تخصصی مهاجرت و راهنمایی تشکیل پرونده ویزا",
      features: ["مهاجرت به آلمان", "مهاجرت به ایتالیا"],
    },
    {
      title: "ثبت ازدواج بین‌المللی",
      description: "ثبت رسمی ازدواج بین‌المللی در ارمنستان",
      features: ["مشاوره حقوقی", "ثبت رسمی", "ترجمه مدارک"],
    },
  ],
  en: [
    {
      title: "Official Translation",
      description: "Official translation of all educational, personal and commercial documents",
      features: ["Persian", "German", "English", "French", "Italian", "Armenian"],
    },
    {
      title: "Apostille Services",
      description: "Apostille certification from ministries",
      features: ["Ministry of Justice", "Foreign Affairs", "Embassies"],
    },
    {
      title: "Company Registration",
      description: "Company registration and all related services",
      features: ["Social Code", "Bank Account", "Accountant", "Residence Permit"],
    },
    {
      title: "Immigration Consultation",
      description: "Specialized immigration consultation and visa file guidance",
      features: ["Immigration to Germany", "Immigration to Italy"],
    },
    {
      title: "International Marriage",
      description: "Official international marriage registration in Armenia",
      features: ["Legal Consultation", "Official Registration", "Document Translation"],
    },
  ],
}

export function Services() {
  const { locale, t } = useLanguage()
  const services = servicesData[locale]

  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t.services.title}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            {locale === 'fa' ? 'خدمات حقوقی و ترجمه در ارمنستان' : 'Legal and Translation Services in Armenia'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = icons[index]
            return (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
