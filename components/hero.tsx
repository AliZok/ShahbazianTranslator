"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, FileText, Building2, Plane } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { locale, t } = useLanguage()
  const Arrow = locale === 'fa' ? ArrowLeft : ArrowRight

  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {locale === 'fa' ? 'مرجع حقوقی در ارمنستان' : 'Legal Reference in Armenia'}
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            {locale === 'fa' ? (
              <>
                دارالترجمه رسمی
                <span className="text-primary block mt-2">شهبازیان</span>
              </>
            ) : (
              <>
                Shahbazian
                <span className="text-primary block mt-2">Official Translation</span>
              </>
            )}
          </h1>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="gap-2 w-full sm:w-auto" asChild>
              <a href="tel:+37496680280">
                {t.hero.cta}
                <Arrow className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10" asChild>
              <a href="#services">
                {t.hero.ctaSecondary}
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 bg-secondary rounded-lg p-4">
              <div className="p-2 rounded-full bg-primary/20">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className={locale === 'fa' ? 'text-right' : 'text-left'}>
                <p className="text-sm font-medium text-foreground">
                  {locale === 'fa' ? 'ترجمه رسمی' : 'Translation'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {locale === 'fa' ? '۶ زبان' : '6 Languages'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-secondary rounded-lg p-4">
              <div className="p-2 rounded-full bg-primary/20">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div className={locale === 'fa' ? 'text-right' : 'text-left'}>
                <p className="text-sm font-medium text-foreground">
                  {locale === 'fa' ? 'ثبت شرکت' : 'Company Reg.'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {locale === 'fa' ? 'امور کامل' : 'Full Service'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-secondary rounded-lg p-4">
              <div className="p-2 rounded-full bg-primary/20">
                <Plane className="h-5 w-5 text-primary" />
              </div>
              <div className={locale === 'fa' ? 'text-right' : 'text-left'}>
                <p className="text-sm font-medium text-foreground">
                  {locale === 'fa' ? 'مشاوره مهاجرت' : 'Immigration'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {locale === 'fa' ? 'آلمان و ایتالیا' : 'Germany & Italy'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
