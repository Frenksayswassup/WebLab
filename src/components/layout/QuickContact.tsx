import { siteConfig } from '../../config/site'
import { useT } from '../../i18n'
import { PhoneIcon, WhatsAppIcon } from '../ui/Icons'

/** Floating call + WhatsApp buttons, shown on every page (bottom-right). */
export function QuickContact() {
  const t = useT()
  const { phone, whatsapp } = siteConfig.contact
  if (!phone && !whatsapp) return null

  const btn =
    'grid size-14 place-items-center rounded-full text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:scale-105'

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 print:hidden">
      {phone && (
        <a href={`tel:${phone.replace(/\s/g, '')}`} aria-label={`${t.common.callUs}: ${phone}`} title={phone} className={`${btn} bg-accent`}>
          <PhoneIcon className="size-6" />
        </a>
      )}
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.common.whatsappUs}
          title={t.common.whatsappUs}
          className={`${btn} bg-[#25D366]`}
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
    </div>
  )
}
