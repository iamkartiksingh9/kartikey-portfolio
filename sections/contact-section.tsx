"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Reveal } from "@/components/animations/reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { SocialLinks } from "@/components/shared/social-links";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { PortfolioData } from "@/types";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection({ data }: { data: PortfolioData }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormValues>();

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    setStatus("success");
    reset();
  });

  return (
    <SectionShell id="contact">
      <SectionHeading
        eyebrow={data.contact.eyebrow}
        title={data.contact.title}
        description={data.contact.description}
      />

      <div className="mt-14 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <Card className="h-full p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.26em] text-accent">Direct Reach</p>
            <a href={`mailto:${data.contact.email}`} className="mt-4 block font-display text-3xl font-bold text-white">
              {data.contact.email}
            </a>
            <p className="mt-5 text-base leading-8 text-white/66">{data.contact.description}</p>

            <div className="mt-8">
              <SocialLinks items={data.contact.socialLinks} />
            </div>

            <div className="mt-8">
              <ButtonLink href={data.contact.resumeHref}>{data.contact.resumeLabel}</ButtonLink>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="p-6 md:p-8">
            <form onSubmit={onSubmit} className="grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="sr-only" htmlFor="contact-name">
                    {data.contact.formLabels.name}
                  </label>
                  <Input
                    id="contact-name"
                    placeholder={data.contact.formLabels.name}
                    {...register("name", { required: true, minLength: 2 })}
                  />
                  {errors.name ? <p className="mt-2 text-sm text-rose-300">Please enter your name.</p> : null}
                </div>
                <div>
                  <label className="sr-only" htmlFor="contact-email">
                    {data.contact.formLabels.email}
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder={data.contact.formLabels.email}
                    {...register("email", {
                      required: true,
                      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                    })}
                  />
                  {errors.email ? <p className="mt-2 text-sm text-rose-300">Please enter a valid email.</p> : null}
                </div>
              </div>

              <div>
                <label className="sr-only" htmlFor="contact-subject">
                  {data.contact.formLabels.subject}
                </label>
                <Input
                  id="contact-subject"
                  placeholder={data.contact.formLabels.subject}
                  {...register("subject", { required: true, minLength: 3 })}
                />
                {errors.subject ? <p className="mt-2 text-sm text-rose-300">Please add a subject.</p> : null}
              </div>

              <div>
                <label className="sr-only" htmlFor="contact-message">
                  {data.contact.formLabels.message}
                </label>
                <Textarea
                  id="contact-message"
                  placeholder={data.contact.formLabels.message}
                  {...register("message", { required: true, minLength: 10 })}
                />
                {errors.message ? <p className="mt-2 text-sm text-rose-300">Please share a bit more detail.</p> : null}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? data.contact.formLabels.sending : data.contact.formLabels.submit}
                </Button>
                {status === "success" ? <p className="text-sm text-accent">{data.contact.formLabels.success}</p> : null}
                {status === "error" ? <p className="text-sm text-rose-300">{data.contact.formLabels.error}</p> : null}
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}
