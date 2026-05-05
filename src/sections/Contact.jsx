import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/Button";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "pedro@example.com",
    href: "mailto:pedro@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
  },
];

export const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setSubmitStatus({
        type: "success",
        message: "Message sent successfully!",
      });

      setFormData({ name: "", email: "", message: "" });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-sm uppercase">
          {t("contact.badge")}
        </span>

        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          {t("contact.title1")}{" "}
          <span className="font-serif italic text-white">
            {t("contact.title2")}
          </span>
        </h2>

        <p className="text-muted-foreground mt-4">
          {t("contact.desc")}
        </p>
      </div>

      {/* Grid */}
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

        {/* FORM */}
        <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl space-y-6">

          <input
            placeholder={t("contact.form.namePlaceholder")}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 bg-surface rounded-xl"
          />

          <input
            placeholder={t("contact.form.emailPlaceholder")}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-3 bg-surface rounded-xl"
          />

          <textarea
            rows={5}
            placeholder={t("contact.form.messagePlaceholder")}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full p-3 bg-surface rounded-xl"
          />

          <Button type="submit" className="w-full">
            {isLoading
              ? t("contact.button.sending")
              : t("contact.button.send")}
            <Send />
          </Button>

          {submitStatus.type && (
            <div className="text-green-400 flex items-center gap-2">
              <CheckCircle />
              {submitStatus.message}
            </div>
          )}
        </form>

        {/* INFO */}
        <div className="space-y-6">

          <div className="glass p-8 rounded-3xl">
            <h3 className="text-xl font-semibold mb-6">
              {t("contact.info.title")}
            </h3>

            {contactInfo.map((item, i) => (
              <a key={i} href={item.href} className="flex gap-4 p-3">
                <item.icon className="text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    {item.label}
                  </div>
                  <div>{item.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="glass p-8 rounded-3xl">
            <div className="text-green-500 font-medium mb-2">
              {t("contact.info.availability")}
            </div>
            <p className="text-sm text-muted-foreground">
              {t("contact.info.availabilityText")}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};