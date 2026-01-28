import { ContactIcon } from './ContactIcon';

interface ContactInfoProps {
  phone: string;
  location: string;
}

export function ContactInfo({ phone, location }: ContactInfoProps) {
  return (
    <div className="space-y-8">
      <ContactIcon icon="phone" label="সরাসরি কথা বলুন" value={phone} />
      <ContactIcon icon="location" label="ভিজিট করুন" value={location} />
    </div>
  );
}
