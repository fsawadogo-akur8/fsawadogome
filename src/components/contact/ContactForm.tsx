
import React, { useState, useRef } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface ContactFormProps {
  formRef: React.RefObject<HTMLFormElement>;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ formRef }) => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // This function detects if we're running on a Netlify site
  const isNetlify = () => {
    return window.location.hostname.includes('netlify') || 
           window.location.hostname.includes('lovableproject.com');
  };

  const validateForm = (formData: FormData): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Name validation
    const name = formData.get('name') as string;
    if (!name || name.trim() === '') {
      newErrors.name = t("nameRequired");
      isValid = false;
    }

    // Email validation
    const email = formData.get('email') as string;
    if (!email || email.trim() === '') {
      newErrors.email = t("emailRequired");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t("invalidEmail");
      isValid = false;
    }

    // Subject validation
    const subject = formData.get('subject') as string;
    if (!subject || subject.trim() === '') {
      newErrors.subject = t("subjectRequired");
      isValid = false;
    }

    // Message validation
    const message = formData.get('message') as string;
    if (!message || message.trim() === '') {
      newErrors.message = t("messageRequired");
      isValid = false;
    } else if (message.length < 20) {
      newErrors.message = t("messageTooShort");
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get form data
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    // Validate the form
    if (!validateForm(formData)) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (isNetlify()) {
        // Encode the form data for Netlify forms
        const urlEncodedData = new URLSearchParams(formData as any).toString();
        
        // Submit to Netlify forms endpoint
        const response = await fetch("/", {
          method: "POST",
          headers: { 
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json"
          },
          body: urlEncodedData,
        });
        
        if (response.ok) {
          toast({
            title: t("messageSent"),
            description: t("thankYouMessage"),
          });
          form.reset();
          setErrors({});
        } else {
          console.error("Form submission failed:", response.status, response.statusText);
          throw new Error(`Form submission failed: ${response.status} ${response.statusText}`);
        }
      } else {
        // For local development testing
        console.log("Form submission data (local dev):", Object.fromEntries(formData));
        // Simulate a successful submission after a delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast({
          title: t("messageSent"),
          description: t("thankYouMessage"),
        });
        form.reset();
        setErrors({});
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: t("errorSending"),
        description: t("tryAgainLater"),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="glass-card p-8 opacity-0"
      ref={formRef}
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <h3 className="text-xl font-semibold mb-6">{t("sendMessage")}</h3>
      
      {/* Netlify form detection fields */}
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="language" value={language} />
      <p className="hidden">
        <label>Don't fill this out if you're human: <input name="bot-field" /></label>
      </p>
      
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              {t("name")} <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              id="name"
              name="name"
              required
              className={`w-full bg-white/50 border ${errors.name ? "border-red-500" : "border-border"} focus:ring-2 focus:ring-primary/20`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              {t("email")} <span className="text-red-500">*</span>
            </label>
            <Input
              type="email"
              id="email"
              name="email"
              required
              className={`w-full bg-white/50 border ${errors.email ? "border-red-500" : "border-border"} focus:ring-2 focus:ring-primary/20`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>
        </div>
        
        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-1">
            {t("subject")} <span className="text-red-500">*</span>
          </label>
          <Input
            type="text"
            id="subject"
            name="subject"
            required
            className={`w-full bg-white/50 border ${errors.subject ? "border-red-500" : "border-border"} focus:ring-2 focus:ring-primary/20`}
          />
          {errors.subject && (
            <p className="mt-1 text-sm text-red-500">{errors.subject}</p>
          )}
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            {t("message")} <span className="text-red-500">*</span>
            <span className="text-xs text-muted-foreground ml-1">({t("min20Chars")})</span>
          </label>
          <Textarea
            id="message"
            name="message"
            rows={5}
            required
            className={`w-full bg-white/50 border ${errors.message ? "border-red-500" : "border-border"} resize-none focus:ring-2 focus:ring-primary/20`}
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-500">{errors.message}</p>
          )}
        </div>
        
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <span className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
              {t("sending")}
            </>
          ) : (
            <>
              {t("sendMessage")}
              <Send className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
