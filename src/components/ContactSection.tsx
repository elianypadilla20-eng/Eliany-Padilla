import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  Mail,
  MessageCircle,
  Save,
  Send,
} from 'lucide-react';
import { SERVICES } from '../data/studioData';

export interface ContactConfig {
  whatsapp: string;
  email: string;
  instagram: string;
  facebook: string;
}

interface ContactSectionProps {
  contactConfig: ContactConfig;
  onSaveContactConfig: (config: ContactConfig) => void;
  quotePreset: string;
  quotePresetTimestamp: number;
}

interface FormState {
  nombre: string;
  contacto: string;
  servicio: string;
  cantidad: string;
  detalles: string;
  requiereDtf: boolean;
}

interface FormErrors {
  nombre?: string;
  contacto?: string;
  servicio?: string;
  detalles?: string;
}

function normalizeWhatsappHref(raw: string, message?: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 7) return null;
  const encoded = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${encoded}`;
}

function normalizeSocialHref(
  raw: string,
  network: 'instagram' | 'facebook'
): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cleanHandle = trimmed.replace(/^@/, '');
  return network === 'instagram'
    ? `https://instagram.com/${cleanHandle}`
    : `https://facebook.com/${cleanHandle}`;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contactConfig,
  onSaveContactConfig,
  quotePreset,
  quotePresetTimestamp,
}) => {
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [draftConfig, setDraftConfig] = useState<ContactConfig>(contactConfig);
  const [contactNotice, setContactNotice] = useState<string | null>(null);
  const whatsappInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<FormState>({
    nombre: '',
    contacto: '',
    servicio: SERVICES[0].title,
    cantidad: '',
    detalles: '',
    requiereDtf: true,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<FormState | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setDraftConfig(contactConfig);
  }, [contactConfig]);

  useEffect(() => {
    if (quotePreset && quotePresetTimestamp > 0) {
      setSubmittedQuote(null);
      setForm((prev) => ({
        ...prev,
        detalles: quotePreset,
      }));
    }
  }, [quotePreset, quotePresetTimestamp]);

  const validateForm = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.nombre.trim() || state.nombre.trim().length < 2) {
      nextErrors.nombre = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
    }

    const contactVal = state.contacto.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const digitsOnly = contactVal.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 7;

    if (!contactVal) {
      nextErrors.contacto = 'Ingresa un correo electrónico o teléfono válido.';
    } else if (!isEmail && !isPhone) {
      nextErrors.contacto =
        'Formato no válido: escribe un correo (ej. nombre@correo.com) o teléfono de al menos 7 dígitos.';
    }

    if (!state.servicio) {
      nextErrors.servicio = 'Selecciona el servicio que necesitas.';
    }

    if (!state.detalles.trim() || state.detalles.trim().length < 10) {
      nextErrors.detalles =
        'Describe brevemente tu idea, prendas o medidas (mínimo 10 caracteres).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmittedQuote(form);
      setCopiedSummary(false);
    }
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveContactConfig({
      whatsapp: draftConfig.whatsapp.trim(),
      email: draftConfig.email.trim(),
      instagram: draftConfig.instagram.trim(),
      facebook: draftConfig.facebook.trim(),
    });
    setIsEditingContact(false);
    setContactNotice('Datos de contacto actualizados en este navegador.');
  };

  const openEditorForMissing = (channelName: string) => {
    setIsEditingContact(true);
    setContactNotice(
      `Agrega tu ${channelName} en los campos editables para activar el enlace directo.`
    );
    setTimeout(() => {
      whatsappInputRef.current?.focus();
    }, 50);
  };

  const buildQuoteSummaryText = (q: FormState) =>
    [
      'Solicitud de Cotización — PADILLA STUDIO',
      `Nombre: ${q.nombre}`,
      `Contacto: ${q.contacto}`,
      `Servicio: ${q.servicio}`,
      q.cantidad ? `Cantidad / Tallas: ${q.cantidad}` : null,
      `Arte listo para DTF (300 DPI): ${q.requiereDtf ? 'Sí' : 'Por definir'}`,
      `Detalles: ${q.detalles}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async () => {
    if (!submittedQuote) return;
    try {
      await navigator.clipboard.writeText(buildQuoteSummaryText(submittedQuote));
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const whatsappDirectHref = normalizeWhatsappHref(
    contactConfig.whatsapp,
    'Hola PADILLA STUDIO, me gustaría cotizar un diseño personalizado.'
  );

  const whatsappQuoteHref = submittedQuote
    ? normalizeWhatsappHref(
        contactConfig.whatsapp,
        buildQuoteSummaryText(submittedQuote)
      )
    : null;

  const emailHref = contactConfig.email.trim()
    ? `mailto:${contactConfig.email.trim()}?subject=${encodeURIComponent(
        'Cotización de diseño — PADILLA STUDIO'
      )}`
    : null;

  const instagramHref = normalizeSocialHref(contactConfig.instagram, 'instagram');
  const facebookHref = normalizeSocialHref(contactConfig.facebook, 'facebook');

  return (
    <section
      id="contacto"
      className="bg-[#160826] text-white py-16 lg:py-24 border-b border-[#3B1D5E]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Editable Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#F472B6] uppercase">
              Contacto y cotizaciones
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Cuéntanos tu idea y cotiza tu próximo diseño.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-purple-200/80">
              Escríbenos directamente por WhatsApp, correo electrónico o redes
              sociales, o completa el formulario con los detalles de tu prenda.
            </p>

            {/* Editable Contact Panel */}
            <div className="mt-8 rounded-xl border border-[#3B1D5E] bg-[#210E38] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#3B1D5E]">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Canales del estudio
                  </h3>
                  <p className="text-xs text-purple-200/75 mt-0.5">
                    Campos editables para configurar tus datos reales
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingContact((prev) => !prev);
                    setContactNotice(null);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[36px] rounded-md border border-[#4C267A] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#F472B6] hover:text-[#F472B6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEditingContact ? 'Cerrar edición' : 'Editar datos'}</span>
                </button>
              </div>

              {contactNotice && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-md border border-[#F472B6]/40 bg-[#DB2777]/15 px-3 py-2.5 text-xs text-purple-100"
                >
                  <AlertCircle
                    className="w-4 h-4 text-[#F472B6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{contactNotice}</span>
                </div>
              )}

              {isEditingContact ? (
                <form onSubmit={handleSaveConfig} className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="cfg-whatsapp"
                      className="block text-xs font-medium text-purple-100 mb-1"
                    >
                      Número de WhatsApp (con código de país)
                    </label>
                    <input
                      ref={whatsappInputRef}
                      id="cfg-whatsapp"
                      type="text"
                      value={draftConfig.whatsapp}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          whatsapp: e.target.value,
                        }))
                      }
                      placeholder="Ej. +52 55 0000 0000"
                      className="w-full min-h-[42px] rounded-md border border-[#4C267A] bg-[#160826] px-3 py-2 text-sm text-white placeholder:text-purple-300/40 focus:border-[#F472B6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cfg-email"
                      className="block text-xs font-medium text-purple-100 mb-1"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="cfg-email"
                      type="email"
                      value={draftConfig.email}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="tu-correo@dominio.com"
                      className="w-full min-h-[42px] rounded-md border border-[#4C267A] bg-[#160826] px-3 py-2 text-sm text-white placeholder:text-purple-300/40 focus:border-[#F472B6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cfg-instagram"
                      className="block text-xs font-medium text-purple-100 mb-1"
                    >
                      Instagram (usuario o enlace completo)
                    </label>
                    <input
                      id="cfg-instagram"
                      type="text"
                      value={draftConfig.instagram}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          instagram: e.target.value,
                        }))
                      }
                      placeholder="@tu_usuario o https://instagram.com/..."
                      className="w-full min-h-[42px] rounded-md border border-[#4C267A] bg-[#160826] px-3 py-2 text-sm text-white placeholder:text-purple-300/40 focus:border-[#F472B6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cfg-facebook"
                      className="block text-xs font-medium text-purple-100 mb-1"
                    >
                      Facebook (página o enlace completo)
                    </label>
                    <input
                      id="cfg-facebook"
                      type="text"
                      value={draftConfig.facebook}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          facebook: e.target.value,
                        }))
                      }
                      placeholder="tu_pagina o https://facebook.com/..."
                      className="w-full min-h-[42px] rounded-md border border-[#4C267A] bg-[#160826] px-3 py-2 text-sm text-white placeholder:text-purple-300/40 focus:border-[#F472B6] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] rounded-md bg-[#DB2777] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BE185D] transition-colors cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Guardar datos</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftConfig(contactConfig);
                        setIsEditingContact(false);
                      }}
                      className="inline-flex items-center justify-center min-h-[42px] rounded-md border border-[#4C267A] px-4 py-2 text-xs font-semibold text-purple-200 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-4 space-y-3">
                  {/* WhatsApp Button */}
                  {whatsappDirectHref ? (
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 w-full min-h-[48px] rounded-md bg-[#DB2777] px-4 py-3 text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Escribir por WhatsApp ({contactConfig.whatsapp})</span>
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openEditorForMissing('número de WhatsApp')}
                      className="flex items-center justify-between gap-3 w-full min-h-[48px] rounded-md bg-[#DB2777] px-4 py-3 text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors cursor-pointer text-left"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Botón de WhatsApp (configurar número)</span>
                      </span>
                      <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}

                  {/* Email Row */}
                  {emailHref ? (
                    <a
                      href={emailHref}
                      className="flex items-center justify-between gap-3 w-full min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-4 py-2.5 text-sm text-purple-100 hover:border-[#F472B6] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5 truncate">
                        <Mail className="w-4 h-4 text-[#F472B6] shrink-0" aria-hidden="true" />
                        <span className="truncate">{contactConfig.email}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-purple-300/60 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openEditorForMissing('correo electrónico')}
                      className="flex items-center justify-between gap-3 w-full min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-4 py-2.5 text-sm text-purple-200/75 hover:border-[#F472B6] hover:text-white transition-colors cursor-pointer text-left"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#F472B6] shrink-0" aria-hidden="true" />
                        <span>Correo electrónico (campo editable)</span>
                      </span>
                      <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  )}

                  {/* Social Links Row */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {instagramHref ? (
                      <a
                        href={instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#F472B6] transition-colors"
                      >
                        <span className="truncate">Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5 text-purple-300/70 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditorForMissing('usuario de Instagram')}
                        className="flex items-center justify-between gap-2 min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-xs font-semibold text-purple-200/75 hover:border-[#F472B6] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Instagram</span>
                        <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    )}

                    {facebookHref ? (
                      <a
                        href={facebookHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#F472B6] transition-colors"
                      >
                        <span className="truncate">Facebook</span>
                        <ExternalLink className="w-3.5 h-3.5 text-purple-300/70 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditorForMissing('página de Facebook')}
                        className="flex items-center justify-between gap-2 min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-xs font-semibold text-purple-200/75 hover:border-[#F472B6] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Facebook</span>
                        <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#3B1D5E] bg-[#210E38] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-white">
                Formulario de cotización
              </h3>
              <p className="mt-1.5 text-sm text-purple-200/80">
                Completa los datos de tu proyecto para preparar una propuesta a medida.
              </p>

              {submittedQuote ? (
                <div className="mt-6 rounded-lg border border-[#4C267A] bg-[#160826] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#F472B6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-lg font-bold text-white">
                        Cotización preparada correctamente
                      </h4>
                      <p className="mt-1 text-sm text-purple-100/85">
                        Gracias, {submittedQuote.nombre}. Tu solicitud para{' '}
                        <strong className="text-white">{submittedQuote.servicio}</strong>{' '}
                        quedó lista.
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 whitespace-pre-wrap rounded-md border border-[#3B1D5E] bg-[#210E38] p-4 font-mono text-xs text-purple-100 leading-relaxed">
                    {buildQuoteSummaryText(submittedQuote)}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {whatsappQuoteHref ? (
                      <a
                        href={whatsappQuoteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#DB2777] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Enviar resumen por WhatsApp</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditorForMissing('número de WhatsApp')}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#DB2777] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE185D] transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Configurar WhatsApp para enviar</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md border border-[#4C267A] px-4 py-2.5 text-sm font-semibold text-white hover:border-white transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copiedSummary ? 'Resumen copiado' : 'Copiar resumen'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedQuote(null);
                        setForm({
                          nombre: '',
                          contacto: '',
                          servicio: SERVICES[0].title,
                          cantidad: '',
                          detalles: '',
                          requiereDtf: true,
                        });
                      }}
                      className="min-h-[44px] px-3 py-2 text-xs font-semibold text-purple-200/80 hover:text-white transition-colors cursor-pointer"
                    >
                      Nueva cotización
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-nombre"
                        className="block text-xs font-semibold text-purple-100 mb-1.5"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="quote-nombre"
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, nombre: e.target.value }));
                          if (errors.nombre) {
                            setErrors((prev) => ({ ...prev, nombre: undefined }));
                          }
                        }}
                        placeholder="Tu nombre o marca"
                        aria-invalid={Boolean(errors.nombre)}
                        className={`w-full min-h-[44px] rounded-md border bg-[#160826] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/40 focus:outline-none ${
                          errors.nombre
                            ? 'border-[#F472B6]'
                            : 'border-[#3B1D5E] focus:border-[#F472B6]'
                        }`}
                      />
                      {errors.nombre && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F472B6]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.nombre}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-contacto"
                        className="block text-xs font-semibold text-purple-100 mb-1.5"
                      >
                        Correo electrónico o teléfono *
                      </label>
                      <input
                        id="quote-contacto"
                        type="text"
                        required
                        value={form.contacto}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, contacto: e.target.value }));
                          if (errors.contacto) {
                            setErrors((prev) => ({ ...prev, contacto: undefined }));
                          }
                        }}
                        placeholder="Correo o número de WhatsApp"
                        aria-invalid={Boolean(errors.contacto)}
                        className={`w-full min-h-[44px] rounded-md border bg-[#160826] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/40 focus:outline-none ${
                          errors.contacto
                            ? 'border-[#F472B6]'
                            : 'border-[#3B1D5E] focus:border-[#F472B6]'
                        }`}
                      />
                      {errors.contacto && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F472B6]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contacto}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-servicio"
                        className="block text-xs font-semibold text-purple-100 mb-1.5"
                      >
                        Servicio principal *
                      </label>
                      <select
                        id="quote-servicio"
                        value={form.servicio}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, servicio: e.target.value }))
                        }
                        className="w-full min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-sm text-white focus:border-[#F472B6] focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.number} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Proyecto integral / Colección completa">
                          Proyecto integral / Colección completa
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-cantidad"
                        className="block text-xs font-semibold text-purple-100 mb-1.5"
                      >
                        Prendas / Tallas estimadas
                      </label>
                      <input
                        id="quote-cantidad"
                        type="text"
                        value={form.cantidad}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, cantidad: e.target.value }))
                        }
                        placeholder="Ej. 1 diseño frente/espalda · Tallas S-XL"
                        className="w-full min-h-[44px] rounded-md border border-[#3B1D5E] bg-[#160826] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/40 focus:border-[#F472B6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-detalles"
                      className="block text-xs font-semibold text-purple-100 mb-1.5"
                    >
                      Cuéntanos tu idea, colores y ubicaciones *
                    </label>
                    <textarea
                      id="quote-detalles"
                      rows={4}
                      required
                      value={form.detalles}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, detalles: e.target.value }));
                        if (errors.detalles) {
                          setErrors((prev) => ({ ...prev, detalles: undefined }));
                        }
                      }}
                      placeholder="Describe el estilo visual, colores de camiseta, ubicaciones (pecho, espalda, mangas) y si ya cuentas con logotipo o referencias..."
                      aria-invalid={Boolean(errors.detalles)}
                      className={`w-full rounded-md border bg-[#160826] px-3.5 py-2.5 text-sm text-white placeholder:text-purple-300/40 focus:outline-none ${
                        errors.detalles
                          ? 'border-[#F472B6]'
                          : 'border-[#3B1D5E] focus:border-[#F472B6]'
                      }`}
                    />
                    {errors.detalles && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F472B6]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.detalles}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="quote-dtf"
                      type="checkbox"
                      checked={form.requiereDtf}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          requiereDtf: e.target.checked,
                        }))
                      }
                      className="mt-1 h-4 w-4 rounded border-[#3B1D5E] bg-[#160826] accent-[#DB2777] cursor-pointer"
                    />
                    <label
                      htmlFor="quote-dtf"
                      className="text-xs sm:text-sm text-purple-100/85 cursor-pointer"
                    >
                      Necesito los archivos preparados y escalados específicamente
                      para impresión DTF (300 DPI con fondo transparente).
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto rounded-md bg-[#DB2777] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#BE185D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#210E38]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Solicitar cotización</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
