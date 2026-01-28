import { ContactForm } from '../contact/ContactForm';
import { ContactInfo } from '../contact/ContactInfo';

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
          <div className="section-fade space-y-12">
            <div className="space-y-4">
              <span className="block text-[12px] font-bold uppercase tracking-[0.4em] text-bashudha-gold">
                Client Services
              </span>
              <h2 className="text-6xl font-bold leading-none tracking-tighter text-white md:text-8xl">
                <span className="brand-signature gold-glass-text">বসুধা</span>{' '}
                <br /> কনসিয়ার্জ
              </h2>
              <p className="max-w-sm text-lg font-light italic leading-relaxed text-white/50">
                আপনার বিশেষ চাহিদার কথা আমাদের জানান। আমরা আপনার সেবায় সর্বদা
                নিয়োজিত।
              </p>
            </div>

            <ContactInfo
              phone="+৮৮০ ১৭१२-३४५६७८"
              location="বনানী শো-রুম, ঢাকা"
            />
          </div>

          <div className="relative section-fade delay-200">
            <div className="absolute inset-0 rounded-full bg-bashudha-gold/5 blur-[100px]" />
            <div className="luxury-border silk-glass relative space-y-10 rounded-[2.5rem] p-10 shadow-2xl md:p-14">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
