import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import AuthBrandLayout from '@/layouts/auth/auth-brand-layout';
import { Head, router, useForm } from '@/lib/app';
import { useAuthStore } from '@/stores/auth';
import { LoaderCircle, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';

export default function PrivacyConsent() {
    const user = useAuthStore((s) => s.user);
    const version = user?.privacy_notice_version ?? '1.0';
    const [noticeOpen, setNoticeOpen] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        consent: false as boolean
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/auth/privacy-consent');
    };

    return (
        <AuthBrandLayout
            title="Data Privacy Notice"
            description="Review and accept the Data Privacy Notice before accessing the FMDQ e-Offering Platform."
        >
            <Head title="Data Privacy Notice" />

            <form onSubmit={submit} className="space-y-5">
                <div className="bg-muted/40 rounded-lg border p-4">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-navy inline-flex items-center gap-1.5 text-sm font-semibold dark:text-white">
                            <ShieldCheck className="size-4" />
                            FMDQ e-Offering Data Privacy Notice
                        </span>
                        <span className="bg-muted text-muted-foreground rounded-full border px-2 py-0.5 text-[11px] font-medium">
                            Version {version}
                        </span>
                    </div>
                    <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                        FMDQ Group PLC and its subsidiaries process your personal and corporate information to verify your identity,
                        manage platform access, process primary market transactions and comply with regulatory obligations under the
                        Nigeria Data Protection Act 2023.
                    </p>

                    <div className="mt-4 flex items-start gap-2.5">
                        <Checkbox
                            id="privacy-consent"
                            checked={data.consent}
                            onCheckedChange={(v) => setData('consent', v === true)}
                            aria-invalid={!!errors.consent}
                            className="mt-0.5"
                        />
                        <Label htmlFor="privacy-consent" className="text-sm leading-snug font-normal">
                            I have read and agree to the{' '}
                            <Dialog open={noticeOpen} onOpenChange={setNoticeOpen}>
                                <DialogTrigger asChild>
                                    <button
                                        type="button"
                                        className="text-navy font-semibold underline underline-offset-2 hover:opacity-80 dark:text-gold-light"
                                    >
                                        Data Privacy Notice
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
                                    <DialogHeader>
                                        <DialogTitle>FMDQ e-Offering Data Privacy Notice (v{version})</DialogTitle>
                                        <DialogDescription>
                                            How FMDQ Group PLC and its subsidiaries collect, use and protect your data.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="text-muted-foreground space-y-3 text-xs leading-relaxed">
                                        <p>
                                            FMDQ Group PLC and its subsidiaries (&ldquo;FMDQ&rdquo;) collect the personal and corporate
                                            information you provide (names, contact details, identification and registration numbers,
                                            bank and depository account details, and supporting documents) to verify your identity,
                                            onboard you to the e-Offering Platform, process subscriptions, allotments and lodgements,
                                            and meet regulatory obligations.
                                        </p>
                                        <p>
                                            Your information may be shared with the Transaction Sponsors of offers you participate in,
                                            the Securities and Exchange Commission, the Central Bank of Nigeria, FMDQ Depository and
                                            other depositories, receiving agents, and service providers acting on FMDQ&apos;s
                                            instructions.
                                        </p>
                                        <p>
                                            Your data is processed in line with the Nigeria Data Protection Act 2023 and retained only
                                            as long as required by law and applicable market regulations. You may request access to,
                                            correction of, or deletion of your data by contacting FMDQ.
                                        </p>
                                    </div>
                                </DialogContent>
                            </Dialog>
                            .
                        </Label>
                    </div>
                    <InputError message={errors.consent} className="mt-2" />
                </div>

                <Button type="submit" className="w-full" disabled={processing || !data.consent}>
                    {processing && <LoaderCircle className="size-4 animate-spin" />}
                    Accept & Continue
                </Button>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={() => router.post('/auth/logout')}
                        className="text-muted-foreground hover:text-foreground text-xs underline underline-offset-2"
                    >
                        Sign out
                    </button>
                </div>
            </form>
        </AuthBrandLayout>
    );
}
