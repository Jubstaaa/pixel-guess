import type { MetaArgs } from 'react-router'

import { Link } from 'react-router'

import { ContentPage, MailLink, Paragraph, Section } from '@/components/prose'
import { pageMeta } from '@/seo'

export const meta = ({ location }: MetaArgs) =>
    pageMeta({
        description:
            'The terms for playing Pixel Guess on the web and in the mobile app.',
        pathname: location.pathname,
        title: 'Terms of Service | Pixel Guess',
    })

const TermsOfServicePage = () => (
    <ContentPage heading="Terms of Service">
        <Paragraph>
            Welcome to Pixel Guess (&quot;we,&quot; &quot;our,&quot; or
            &quot;us&quot;). By accessing or using our website at{' '}
            <Link className="text-primary underline" to="/">
                https://pixelguessgame.com
            </Link>{' '}
            (the &quot;Service&quot;), you agree to be bound by these Terms of
            Service.
        </Paragraph>

        <Section title="Use of Service">
            <Paragraph>
                Pixel Guess is a free online game provided for entertainment
                purposes. You may use the Service for personal, non-commercial
                use. You agree not to misuse the Service, including but not
                limited to attempting to access unauthorized areas, interfering
                with other users, or using automated tools to scrape content.
            </Paragraph>
        </Section>

        <Section title="Intellectual Property">
            <Paragraph>
                The Pixel Guess name, logo, and original game code are the
                property of Pixel Guess. Character images, logos, and other
                media displayed in the game belong to their respective copyright
                holders and are used for educational and entertainment purposes
                under fair use. All trademarks, service marks, and trade names
                are the property of their respective owners.
            </Paragraph>
        </Section>

        <Section title="User Data">
            <Paragraph>
                Pixel Guess does not save your game progress. We do not collect
                personal information or require account creation. For more
                details, please see our{' '}
                <Link className="text-primary underline" to="/privacy-policy">
                    Privacy Policy
                </Link>
                .
            </Paragraph>
        </Section>

        <Section title="Disclaimer">
            <Paragraph>
                The Service is provided &quot;as is&quot; without warranties of
                any kind, either express or implied. We do not guarantee that
                the Service will be available at all times or free of errors.
            </Paragraph>
        </Section>

        <Section title="Limitation of Liability">
            <Paragraph>
                In no event shall Pixel Guess be liable for any indirect,
                incidental, special, or consequential damages arising out of or
                in connection with the use of the Service.
            </Paragraph>
        </Section>

        <Section title="Changes to Terms">
            <Paragraph>
                We reserve the right to update these Terms at any time.
                Continued use of the Service after changes constitutes
                acceptance of the new Terms.
            </Paragraph>
        </Section>

        <Section title="Contact">
            <Paragraph>
                If you have any questions about these Terms, contact us at{' '}
                <MailLink />.
            </Paragraph>
        </Section>
    </ContentPage>
)

export default TermsOfServicePage
