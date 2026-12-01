"use client";

import React, { useActionState, useId, useState } from 'react';
import { submitContact } from '@/actions/submit-contact';
import { CheckIcon } from '@/svg';
import NominaInteractiveMap from '@/components/contacts/NominaInteractiveMap';

const ContactUsFormInner = ({ onReset }: { onReset: () => void }) => {
    const [state, formAction, isPending] = useActionState(submitContact, {});
    const formId = useId();
    const headingId = `${formId}-heading`;
    const nameId = `${formId}-name`;
    const emailId = `${formId}-email`;
    const websiteId = `${formId}-website`;
    const messageId = `${formId}-message`;
    const nameErrorId = `${formId}-name-error`;
    const emailErrorId = `${formId}-email-error`;
    const websiteErrorId = `${formId}-website-error`;
    const messageErrorId = `${formId}-message-error`;

    return (
        <div id="down" className="tp-contact-us-form-ptb pt-60 pb-120">
            <div className="container container-1750">
                <div className="tp-contact-us-form-wrapper">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="tp-contact-us-map p-relative">
                                <NominaInteractiveMap />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="tp-contact-us-wrap">
                                <h2 id={headingId} className="tp-contact-us-title mb-55 tp_fade_anim">Send a Message</h2>

                                {state.success ? (
                                    <div
                                        role="status"
                                        aria-live="polite"
                                        style={{
                                            padding: '40px 30px',
                                            background: '#f0fdf4',
                                            border: '1px solid #bbf7d0',
                                            borderRadius: '16px',
                                            textAlign: 'center',
                                        }}
                                        className="mb-30"
                                    >
                                        <div
                                            aria-hidden="true"
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                borderRadius: '50%',
                                                background: '#22c55e',
                                                color: '#ffffff',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                margin: '0 auto 20px',
                                            }}
                                        >
                                            <CheckIcon />
                                        </div>
                                        <h3 style={{ color: '#15803d', fontSize: '24px', fontWeight: 700, marginBottom: '10px' }}>
                                            Message Sent!
                                        </h3>
                                        <p style={{ color: '#166534', fontSize: '16px', maxWidth: '500px', margin: '0 auto 25px' }}>
                                            {state.message}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={onReset}
                                            className="tp-btn-yellow-green green-solid btn-60"
                                            style={{ padding: '0 30px', height: '50px', fontSize: '15px' }}
                                        >
                                            <span>
                                                <span className="text-1">Send Another Message</span>
                                                <span className="text-2">Send Another Message</span>
                                            </span>
                                        </button>
                                    </div>
                                ) : (
                                    <form id="contact-form" action={formAction} aria-labelledby={headingId}>
                                        {state.message && !state.success && (
                                            <div
                                                role="alert"
                                                style={{
                                                    padding: '16px 20px',
                                                    background: '#fef2f2',
                                                    border: '1px solid #fecaca',
                                                    borderRadius: '10px',
                                                    color: '#b91c1c',
                                                    marginBottom: '25px',
                                                    fontSize: '15px',
                                                }}
                                            >
                                                {state.message}
                                            </div>
                                        )}
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <div className="tp-contact-form-input mb-20">
                                                    <label htmlFor={nameId}>
                                                        Full Name<span aria-hidden="true">*</span>
                                                    </label>
                                                    <input
                                                        id={nameId}
                                                        name="name"
                                                        type="text"
                                                        autoComplete="name"
                                                        enterKeyHint="next"
                                                        placeholder="e.g. John Doe"
                                                        required
                                                        aria-invalid={state.errors?.name ? "true" : undefined}
                                                        aria-describedby={state.errors?.name ? nameErrorId : undefined}
                                                    />
                                                    {state.errors?.name && (
                                                        <span id={nameErrorId} style={{ color: '#dc2626', fontSize: '13px', marginTop: '4px', display: 'block' }}>
                                                            {state.errors.name}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="tp-contact-form-input mb-20">
                                                    <label htmlFor={emailId}>
                                                        Email Address<span aria-hidden="true">*</span>
                                                    </label>
                                                    <input
                                                        id={emailId}
                                                        name="email"
                                                        type="email"
                                                        autoComplete="email"
                                                        autoCorrect="off"
                                                        autoCapitalize="none"
                                                        spellCheck={false}
                                                        enterKeyHint="next"
                                                        placeholder="name@company.com"
                                                        required
                                                        aria-invalid={state.errors?.email ? "true" : undefined}
                                                        aria-describedby={state.errors?.email ? emailErrorId : undefined}
                                                    />
                                                    {state.errors?.email && (
                                                        <span id={emailErrorId} style={{ color: '#dc2626', fontSize: '13px', marginTop: '4px', display: 'block' }}>
                                                            {state.errors.email}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="tp-contact-form-input mb-20">
                                                    <label htmlFor={websiteId}>Website Link</label>
                                                    <input
                                                        id={websiteId}
                                                        name="website"
                                                        type="url"
                                                        autoComplete="url"
                                                        autoCorrect="off"
                                                        autoCapitalize="none"
                                                        spellCheck={false}
                                                        enterKeyHint="next"
                                                        placeholder="https://yourcompany.com"
                                                        aria-invalid={state.errors?.website ? "true" : undefined}
                                                        aria-describedby={state.errors?.website ? websiteErrorId : undefined}
                                                    />
                                                    {state.errors?.website && (
                                                        <span id={websiteErrorId} style={{ color: '#dc2626', fontSize: '13px', marginTop: '4px', display: 'block' }}>
                                                            {state.errors.website}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="tp-contact-form-input mb-20">
                                                    <label htmlFor={messageId}>
                                                        How Can We Help You?<span aria-hidden="true">*</span>
                                                    </label>
                                                    <textarea
                                                        id={messageId}
                                                        name="message"
                                                        placeholder="Briefly describe your project or inquiry..."
                                                        required
                                                        aria-invalid={state.errors?.message ? "true" : undefined}
                                                        aria-describedby={state.errors?.message ? messageErrorId : undefined}
                                                    ></textarea>
                                                    {state.errors?.message && (
                                                        <span id={messageErrorId} style={{ color: '#dc2626', fontSize: '13px', marginTop: '4px', display: 'block' }}>
                                                            {state.errors.message}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="tp-contact-form-btn">
                                                    <button
                                                        className="w-100"
                                                        type="submit"
                                                        disabled={isPending}
                                                        style={{ opacity: isPending ? 0.7 : 1, cursor: isPending ? 'not-allowed' : 'pointer' }}
                                                    >
                                                        <span>
                                                            <span className="text-1">{isPending ? 'Sending...' : 'Send Message'}</span>
                                                            <span className="text-2">{isPending ? 'Sending...' : 'Send Message'}</span>
                                                        </span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ContactUsForm = () => {
    const [formKey, setFormKey] = useState(0);
    return <ContactUsFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
};

export default ContactUsForm;