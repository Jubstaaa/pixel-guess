import type { MetaArgs } from 'react-router'

import { Link } from 'react-router'

import { ContentPage, MailLink, Paragraph, Section } from '@/components/prose'
import { pageMeta } from '@/seo'

export const meta = ({ location }: MetaArgs) =>
    pageMeta({
        description:
            'How Pixel Guess handles your data: what the game and its ads collect, how it is used, and the choices you have.',
        pathname: location.pathname,
        title: 'Privacy Policy | Pixel Guess',
    })

const PrivacyPolicyPage = () => (
    <ContentPage heading="Privacy Policy">
        <Paragraph>
            Welcome to Pixel Guess Game (&quot;we,&quot; &quot;our,&quot; or
            &quot;us&quot;). This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you visit our website{' '}
            <Link className="text-primary underline" to="/">
                https://pixelguessgame.com
            </Link>{' '}
            (the &quot;Site&quot;).
        </Paragraph>

        <Section title="Information We Collect">
            <Paragraph>
                We do not collect any personal information directly. However,
                third-party services used on our website (such as analytics or
                advertisements) may collect certain data.
            </Paragraph>
        </Section>

        <Section title="Cookies">
            <Paragraph>
                We may use cookies to enhance user experience. You can disable
                cookies through your browser settings.
            </Paragraph>
        </Section>

        <Section title="Error Reports">
            <Paragraph>
                When the website or the app hits an error, an error report goes
                to Sentry, the error tracker we use, in its EU (Germany) region:
                the error message and where in the code it happened, the page or
                screen, and the browser or device model and operating system
                version. Reports carry no IP address, advertising identifier,
                cookies or account data, and are used only to fix bugs.
            </Paragraph>
        </Section>

        <Section title="Third-Party Services">
            <Paragraph>
                Our website may contain links to third-party websites. We are
                not responsible for their privacy policies and recommend
                reviewing them separately.
            </Paragraph>
        </Section>

        <Section title="Changes to This Policy">
            <Paragraph>
                We may update this Privacy Policy periodically. Any changes will
                be posted on this page with an updated revision date.
            </Paragraph>
        </Section>

        <Section title="Contact Us">
            <Paragraph>
                If you have any questions about this Privacy Policy, please
                contact us at <MailLink />.
            </Paragraph>
        </Section>
    </ContentPage>
)

export default PrivacyPolicyPage
