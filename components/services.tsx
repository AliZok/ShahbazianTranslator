"use client"

import { 
  Stamp, 
  FileCheck,
  Briefcase,
  CreditCard,
  Scale,
  Landmark,
  Languages,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const servicesData = {
  fa: [
    {
      title: "مهر نوتار",
      description: "تایید مدارک با مهر نوتار رسمی",
      features: ["تایید رسمی مدارک", "مهر نوتار معتبر", "پذیرش در تمام ادارات"],
      icon: Stamp,
    },
    {
      title: "مهر اپوستیل",
      description: "مهر اپوستیل وزارت خارجه و وزارت دادگستری",
      features: ["وزارت خارجه", "وزارت دادگستری", "سفارت‌ها"],
      icon: FileCheck,
    },
    {
      title: "خدمات ورک پرمیت",
      description: "انجام امور اجازه کار در ارمنستان",
      features: ["مجوز کار رسمی", "پیگیری پرونده", "مشاوره تخصصی"],
      icon: Briefcase,
    },
    {
      title: "خدمات کارت اقامت",
      description: "دریافت و تمدید کارت اقامت",
      features: ["دریافت اقامت", "تمدید کارت", "تغییر وضعیت"],
      icon: CreditCard,
    },
    {
      title: "مشاوره حقوقی و قانونی",
      description: "مشاوره تخصصی در امور حقوقی",
      features: ["مشاوره رایگان اولیه", "راهنمایی قانونی", "پیگیری پرونده‌ها"],
      icon: Scale,
    },
    {
      title: "افتتاح حساب فینتیبا",
      description: "کمک در افتتاح حساب Fintiba برای ویزای آلمان",
      features: ["راهنمایی کامل", "پشتیبانی فارسی", "تایید سریع"],
      icon: Landmark,
    },
    {
      title: "ترجمه مدارک آلمانی",
      description: "ترجمه رسمی + لگال مدارک + مهر اپوستیل",
      features: ["ترجمه رسمی", "لگال‌سازی", "مهر اپوستیل"],
      icon: Languages,
    },
  ],
  en: [
    {
      title: "Notary Stamp",
      description: "Document certification with official notary stamp",
      features: ["Official certification", "Valid notary stamp", "Accepted everywhere"],
      icon: Stamp,
    },
    {
      title: "Apostille Stamp",
      description: "Ministry of Foreign Affairs & Justice apostille",
      features: ["Foreign Ministry", "Ministry of Justice", "Embassies"],
      icon: FileCheck,
    },
    {
      title: "Work Permit Services",
      description: "Work permit processing in Armenia",
      features: ["Official work permit", "Case follow-up", "Expert consultation"],
      icon: Briefcase,
    },
    {
      title: "Residence Card Services",
      description: "Residence card acquisition and renewal",
      features: ["Card acquisition", "Card renewal", "Status change"],
      icon: CreditCard,
    },
    {
      title: "Legal Consultation",
      description: "Expert legal and juridical consulting",
      features: ["Free initial consultation", "Legal guidance", "Case follow-up"],
      icon: Scale,
    },
    {
      title: "Fintiba Account Opening",
      description: "Assistance with Fintiba account for German visa",
      features: ["Complete guidance", "Persian support", "Fast approval"],
      icon: Landmark,
    },
    {
      title: "German Document Translation",
      description: "Official translation + Legalization + Apostille stamp",
      features: ["Official translation", "Legalization", "Apostille stamp"],
      icon: Languages,
    },
  ],
  hy: [
    {
      title: "Notar Knik",
      description: "Pastatghteri hastatum pashtoneakan notarov",
      features: ["Pashtoneakan hastatum", "Vaver notar knik", "Yndunvum amenur"],
      icon: Stamp,
    },
    {
      title: "Apostil Knik",
      description: "Artakin gortseri ev artadatutyan nakhararutyunneri apostil",
      features: ["Artakin gortseri nakh.", "Artadatutyan nakh.", "Despanatner"],
      icon: FileCheck,
    },
    {
      title: "Ashkhatanki Tuyltvutyun",
      description: "Ashkhatanki tuyltvutyan dzevakerpum Hayastanum",
      features: ["Pashtoneakan tuyltvutyun", "Gortsi hetkntum", "Masnagitakan khorhrdatvutyun"],
      icon: Briefcase,
    },
    {
      title: "Katsutyаn Qarti Tsarayutyunner",
      description: "Katsutyаn qarti dzerqberum ev erkararayum",
      features: ["Qarti dzerqberum", "Qarti erkararayum", "Kargavijakі pokhutyan"],
      icon: CreditCard,
    },
    {
      title: "Iravakan Khorhrdatvutyun",
      description: "Masnagitakan iravakan khorhrdatvutyun",
      features: ["Anvjar skzbnakan khorhrdatvutyun", "Iravakan ughghekutyun", "Gortseri hetkntum"],
      icon: Scale,
    },
    {
      title: "Fintiba Hashvi Batsun",
      description: "Fintiba hashvi batsman ozhаndakutyun germanakan vizayi hamar",
      features: ["Amboghjakan ughghekutyun", "Parseren ajaktsutyan", "Arag hastatum"],
      icon: Landmark,
    },
    {
      title: "Germaneren Pastatghteri Targmanutyun",
      description: "Pashtoneakan targmanutyun + Legalizatsia + Apostil knik",
      features: ["Pashtoneakan targmanutyun", "Legalizatsia", "Apostil knik"],
      icon: Languages,
    },
  ],
}

export function Services() {
  const { locale, t } = useLanguage()
  const services = servicesData[locale]
  const Arrow = locale === 'fa' ? ArrowLeft : ArrowRight

  const getMainTitle = () => {
    if (locale === 'fa') return 'خدمات حقوقی و ترجمه در ارمنستان'
    if (locale === 'hy') return 'Iravakan ev Targmanchakan Tsarayutyunner Hayastanum'
    return 'Legal and Translation Services in Armenia'
  }

  const getRequestText = () => {
    if (locale === 'fa') return 'درخواست خدمات'
    if (locale === 'hy') return 'Patvirel Tsarayutyunny'
    return 'Request Service'
  }

  return (
    <section id="services" className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/20">
            {t.services.title}
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {getMainTitle()}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-background"
              >
                <CardHeader className="relative">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-all duration-300">
                    <Icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Learn More Link */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                    >
                      {getRequestText()}
                      <Arrow className="h-4 w-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
