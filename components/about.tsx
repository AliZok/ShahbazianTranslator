"use client"

import Image from "next/image"
import { Shield, Award, Clock, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const statsData = {
  fa: [
    { icon: Shield, label: "خدمات معتبر", value: "تضمین کیفیت" },
    { icon: Award, label: "ترجمه رسمی", value: "تایید شده" },
    { icon: Clock, label: "ساعات کاری", value: "۱۱ تا ۱۷" },
    { icon: Users, label: "رضایت مشتری", value: "۱۰۰٪" },
  ],
  en: [
    { icon: Shield, label: "Trusted Services", value: "Quality Guaranteed" },
    { icon: Award, label: "Official Translation", value: "Certified" },
    { icon: Clock, label: "Working Hours", value: "11 to 17" },
    { icon: Users, label: "Customer Satisfaction", value: "100%" },
  ],
}

export function About() {
  const { locale, t } = useLanguage()
  const stats = statsData[locale]

  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {t.about.title}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
              {locale === 'fa' ? 'دارالترجمه رسمی شهبازیان' : 'Shahbazian Official Translation'}
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-pretty">
              {t.about.description}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed text-pretty">
              {locale === 'fa' 
                ? 'هدف ما ارائه خدمات سریع، دقیق و قابل اعتماد به هموطنان عزیز است. با ما تماس بگیرید تا در کوتاه‌ترین زمان ممکن کارهای شما را انجام دهیم.'
                : 'Our goal is to provide fast, accurate and reliable services. Contact us to get your work done in the shortest possible time.'
              }
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-lg bg-secondary border border-border"
                >
                  <div className="p-2 rounded-full bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="font-semibold text-foreground">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary border border-border">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D8%AE%D8%AF%D9%85%D8%A7%D8%AA.PNG-SabN8V4AaubYigfjgFYl1eHqgHIy5W.png"
                alt={locale === 'fa' ? 'خدمات دارالترجمه شهبازیان' : 'Shahbazian Translation Services'}
                width={600}
                height={600}
                className="w-full h-full object-contain p-8"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <p className="text-2xl font-bold">{locale === 'fa' ? '۶' : '6'}</p>
                <p className="text-xs">{locale === 'fa' ? 'زبان' : 'Languages'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
