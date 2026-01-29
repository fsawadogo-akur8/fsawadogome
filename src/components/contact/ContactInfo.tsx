
import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactInfo = () => {
  const { t } = useLanguage();

  const contactItems = [
    {
      icon: Mail,
      label: t("email"),
      value: "contact@fsawadogo.me",
      href: "mailto:contact@fsawadogo.me",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Phone,
      label: t("phone"),
      value: "438-935-8129",
      href: "tel:4389358129",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: MapPin,
      label: t("location"),
      value: t("locationInfo"),
      href: null,
      color: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Contact cards */}
      <div className="grid gap-4">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift card-spotlight"
          >
            <div className="flex items-center gap-5">
              {/* Icon */}
              <div className={`p-4 rounded-xl bg-gradient-to-br ${item.color} bg-opacity-10`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="flex-grow">
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-lg font-semibold text-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group/link"
                  >
                    {item.value}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-all duration-300 -translate-x-1 group-hover/link:translate-x-0" />
                  </a>
                ) : (
                  <p className="text-lg font-semibold text-foreground">{item.value}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Availability card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/20">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Availability</h4>
            <p className="text-sm text-foreground/70 leading-relaxed">
              {t("availability")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
