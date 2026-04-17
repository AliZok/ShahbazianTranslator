"use client"

import Image from "next/image"
import { Phone, MessageCircle, Send } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const servicesData = {
  fa: ["ترجمه رسمی مدارک", "مهر آپوستیل", "ثبت شرکت", "مشاوره مهاجرت", "ثبت ازدواج بین‌المللی"],
  en: ["Document Translation", "Apostille Services", "Company Registration", "Immigration Consultation", "International Marriage"],
}

const languagesData = {
  fa: ["فارسی", "آلمانی", "انگلیسی", "فرانسوی", "ایتالیایی", "ارمنی"],
  en: ["Persian", "German", "English", "French", "Italian", "Armenian"],
}

export function Footer() {
  const { locale, t } = useLanguage()
  const services = servicesData[locale]
  const languages = languagesData[locale]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shahbazian-translate.PNG-FOwxq4DtDNkbeDbUIua99v3xwEafKb.png"
              alt={locale === 'fa' ? 'دارالترجمه رسمی شهبازیان' : 'Shahbazian Official Translation'}
              width={160}
              height={50}
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.ourServices}</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              {locale === 'fa' ? 'زبان‌های ترجمه' : 'Translation Languages'}
            </h3>
            <ul className="space-y-2">
              {languages.map((language, index) => (
                <li key={index} className="text-primary-foreground/80 text-sm">
                  {language}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.contactUs}</h3>
            <div className="space-y-4">
              <a 
                href="tel:+37496680280"
                className="flex items-center gap-3 text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">+374 96 680 280</span>
              </a>
              <a 
                href="https://wa.me/37496680280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{locale === 'fa' ? 'واتساپ' : 'WhatsApp'}</span>
              </a>
              <a 
                href="https://t.me/+37496680280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 text-sm hover:text-primary-foreground transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>{locale === 'fa' ? 'تلگرام' : 'Telegram'}</span>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/80">
                {locale === 'fa' ? 'ساعات کاری:' : 'Working Hours:'}
                <br />
                {locale === 'fa' ? 'شنبه تا پنجشنبه، ۱۱ تا ۱۷' : 'Saturday to Thursday, 11 to 17'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <p className="text-center text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} {locale === 'fa' ? 'دارالترجمه رسمی شهبازیان' : 'Shahbazian Official Translation'}. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  )
}
