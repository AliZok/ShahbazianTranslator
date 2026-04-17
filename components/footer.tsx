"use client"

import Image from "next/image"
import { Phone, MessageCircle, Send, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const servicesData = {
  fa: ["مهر نوتار", "مهر اپوستیل", "خدمات ورک پرمیت", "خدمات کارت اقامت", "مشاوره حقوقی", "افتتاح حساب فینتیبا", "ترجمه مدارک آلمانی"],
  en: ["Notary Stamp", "Apostille Stamp", "Work Permit Services", "Residence Card Services", "Legal Consultation", "Fintiba Account Opening", "German Document Translation"],
  hy: ["Notar Knik", "Apostil Knik", "Ashkhatanki Tuyltvutyun", "Katsutyаn Qart", "Iravakan Khorhrдatvutyun", "Fintiba Hashvi", "Germaneren Targmanutyun"],
}

const languagesData = {
  fa: ["فارسی", "آلمانی", "انگلیسی", "فرانسوی", "ایتالیایی", "ارمنی"],
  en: ["Persian", "German", "English", "French", "Italian", "Armenian"],
  hy: ["Parseren", "Germaneren", "Angleren", "Franseren", "Italeren", "Hayeren"],
}

export function Footer() {
  const { locale, t } = useLanguage()
  const services = servicesData[locale]
  const languages = languagesData[locale]

  const getCompanyName = () => {
    if (locale === 'fa') return 'دارالترجمه رسمی شهبازیان'
    if (locale === 'hy') return 'Shahbazyan Pashtoneakan Targmanutyun'
    return 'Shahbazian Official Translation'
  }

  const getMadeWithText = () => {
    if (locale === 'fa') return { before: 'ساخته شده با', after: 'در ارمنستان' }
    if (locale === 'hy') return { before: 'Steghtsvats', after: 'Hayastanum' }
    return { before: 'Made with', after: 'in Armenia' }
  }

  return (
    <footer className="bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shahbazian-translate.PNG-FOwxq4DtDNkbeDbUIua99v3xwEafKb.png"
              alt={getCompanyName()}
              width={160}
              height={50}
              className="h-12 w-auto mb-5 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a 
                href="https://wa.me/37496680280" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a 
                href="https://t.me/+37496680280" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Send className="h-5 w-5" />
              </a>
              <a 
                href="tel:+37496680280"
                className="p-2.5 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-5">{t.footer.ourServices}</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50 group-hover:bg-primary-foreground transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              {t.footer.languages}
            </h3>
            <ul className="space-y-3">
              {languages.map((language, index) => (
                <li key={index} className="text-primary-foreground/70 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50" />
                  {language}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-5">{t.footer.contactUs}</h3>
            <div className="space-y-4">
              <a 
                href="tel:+37496680280"
                className="flex items-center gap-3 text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
              >
                <div className="p-2 rounded-lg bg-primary-foreground/10">
                  <Phone className="h-4 w-4" />
                </div>
                <span dir="ltr">+374 96 680 280</span>
              </a>
              <a 
                href="https://wa.me/37496680280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
              >
                <div className="p-2 rounded-lg bg-primary-foreground/10">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <span>WhatsApp</span>
              </a>
              <a 
                href="https://t.me/+37496680280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
              >
                <div className="p-2 rounded-lg bg-primary-foreground/10">
                  <Send className="h-4 w-4" />
                </div>
                <span>Telegram</span>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/70">
                <span className="font-medium text-primary-foreground">{t.footer.workingHours}</span>
                <br />
                {t.footer.workingHoursValue}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <p className="text-center text-primary-foreground/60 text-sm flex items-center justify-center gap-1 flex-wrap">
            <span>© {new Date().getFullYear()} {getCompanyName()}.</span>
            <span>{t.footer.rights}.</span>
            <span className="flex items-center gap-1">
              {getMadeWithText().before}
              <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-400" />
              {getMadeWithText().after}
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
