const EFFECTIVE_DATE = 'January 1, 2027';
const LAST_UPDATED = 'January 1, 2027';

export const LEGAL_TABS = [
  { id: 'privacy', label: 'Privacy Policy', href: '/privacy' },
  { id: 'terms', label: 'Terms of Service', href: '/terms' },
];

export const LEGAL_DOCUMENTS = {
  terms: {
    id: 'terms',
    label: 'Terms of Service',
    path: '/terms',
    effectiveDate: EFFECTIVE_DATE,
    lastUpdated: LAST_UPDATED,
    description:
      'Read the Everfield Hosting Terms of Service, including eligibility, acceptable use, resource limitations, availability, and liability.',
    body: `
      <p>Welcome to Everfield Hosting ("Everfield", "we", "us", or "our"), a hosting project and property of Aivink ("Aivink"). Everfield operates under the Aivink organization.</p>
      <p>By accessing our website, creating an account, using our hosting infrastructure, or accessing any of our services, you agree to these Terms of Service.</p>
      <p>If you do not agree with these terms, you must discontinue using our services.</p>

      <h2>1. Our Services</h2>
      <p>Everfield provides free hosting services for personal and community projects, including:</p>
      <ul>
        <li>Minecraft server hosting.</li>
        <li>Discord bot hosting.</li>
        <li>Personal applications and projects.</li>
        <li>Other services explicitly supported by Everfield.</li>
      </ul>
      <p>Everfield operates under Aivink and may use infrastructure, resources, and operational services managed by Aivink.</p>
      <p>Our services are provided without a guaranteed uptime, performance level, or availability commitment unless explicitly stated otherwise.</p>
      <p>We reserve the right to modify, introduce, restrict, or discontinue any service at our discretion.</p>

      <h2>2. Eligibility and Accounts</h2>
      <p>To use Everfield, you must:</p>
      <ul>
        <li>Have access to a valid Discord account.</li>
        <li>Be a member of our official Discord community.</li>
        <li>Possess the required Discord role to access hosting.</li>
        <li>Provide accurate information when registering.</li>
        <li>Comply with these Terms of Service.</li>
      </ul>
      <p>Users are responsible for maintaining the security of their accounts and credentials.</p>
      <p>You must not share, sell, transfer, or otherwise distribute your hosting account without our prior permission.</p>
      <p>Everfield currently limits users to one hosting server per account.</p>
      <p>Your Discord account may be associated with your Pterodactyl hosting account for authentication, eligibility verification, and account management.</p>

      <h2>3. Acceptable Use Policy</h2>
      <p>You agree not to use Everfield for any unlawful, harmful, abusive, or unauthorized activities.</p>
      <p>The following activities are strictly prohibited:</p>
      <ul>
        <li>Hosting malware, viruses, ransomware, or other malicious software.</li>
        <li>Operating phishing websites or credential-stealing services.</li>
        <li>Launching DDoS attacks or conducting unauthorized network attacks.</li>
        <li>Hosting illegal content or distributing copyrighted material without authorization.</li>
        <li>Cryptocurrency mining or other unauthorized resource-intensive operations.</li>
        <li>Operating botnets, proxies, VPNs, or network tunnelling services without permission.</li>
        <li>Hosting spam bots, mass-messaging systems, or automated abuse tools.</li>
        <li>Attempting to exploit, disrupt, or gain unauthorized access to Everfield or Aivink infrastructure.</li>
        <li>Circumventing resource limits, restrictions, or security mechanisms.</li>
        <li>Reselling, renting, or commercially redistributing hosting resources without permission.</li>
        <li>Using hosting resources to harass, threaten, or harm others.</li>
      </ul>
      <p>We reserve the right to investigate suspected violations and take appropriate action.</p>

      <h2>4. Resource Limitations</h2>
      <p>Everfield operates shared hosting infrastructure. Resources are limited and distributed among users.</p>
      <p>CPU, memory, storage, network bandwidth, and other resources may be restricted depending on availability.</p>
      <p>You acknowledge that:</p>
      <ul>
        <li>Resources are not guaranteed to remain available indefinitely.</li>
        <li>Server performance may vary depending on infrastructure load.</li>
        <li>Resource allocations may change when necessary.</li>
        <li>Servers may be moved between infrastructure nodes.</li>
        <li>Excessive resource consumption may result in restrictions or suspension.</li>
      </ul>
      <p>You must not attempt to bypass resource limitations or interfere with other users' services.</p>

      <h2>5. Availability and Maintenance</h2>
      <p>Everfield does not guarantee uninterrupted service.</p>
      <p>Services may become temporarily or permanently unavailable due to:</p>
      <ul>
        <li>Scheduled or emergency maintenance.</li>
        <li>Hardware or infrastructure failures.</li>
        <li>Network disruptions.</li>
        <li>Security incidents.</li>
        <li>Upstream provider outages.</li>
        <li>Resource limitations.</li>
        <li>Circumstances outside our reasonable control.</li>
      </ul>
      <p>We may restart, suspend, migrate, or temporarily disable services when necessary to maintain infrastructure stability and security.</p>
      <p>Aivink may also coordinate or perform maintenance affecting Everfield infrastructure.</p>

      <h2>6. User Content and Data</h2>
      <p>You retain responsibility for all files, applications, configurations, databases, and other content uploaded or stored through your hosting server.</p>
      <p>You are responsible for ensuring that your content:</p>
      <ul>
        <li>Complies with applicable laws.</li>
        <li>Does not violate third-party rights.</li>
        <li>Does not contain malicious software.</li>
        <li>Does not violate these Terms of Service.</li>
      </ul>
      <p>You should maintain your own backups of important data.</p>
      <p>Everfield does not guarantee that your files, databases, or server configurations can always be recovered following an outage, deletion, or infrastructure failure.</p>

      <h2>7. Suspension and Termination</h2>
      <p>We reserve the right to restrict, suspend, or terminate access to any account or service when:</p>
      <ul>
        <li>These Terms of Service are violated.</li>
        <li>Hosting resources are abused.</li>
        <li>An account presents a security risk.</li>
        <li>A user engages in fraudulent or malicious activity.</li>
        <li>Infrastructure stability or security is threatened.</li>
        <li>A service is discontinued.</li>
        <li>An account is used for prohibited activities.</li>
      </ul>
      <p>Depending on the severity of the situation, action may be taken without prior notice.</p>
      <p>We may also remove access to hosting when a user no longer satisfies the eligibility requirements.</p>
      <p>Aivink may exercise operational oversight over Everfield and its services, including decisions necessary to protect the organization and its infrastructure.</p>

      <h2>8. Free Hosting Disclaimer</h2>
      <p>Everfield currently provides hosting services free of charge.</p>
      <p>Free hosting does not constitute a guarantee of permanent access, unlimited resources, or uninterrupted availability.</p>
      <p>We reserve the right to change resource allocations, eligibility requirements, service limitations, or the availability of free hosting.</p>
      <p>Unless explicitly agreed otherwise, users are not entitled to compensation for interruptions, resource reductions, or service discontinuation.</p>

      <h2>9. Third-Party Services</h2>
      <p>Everfield relies on third-party infrastructure and services to operate.</p>
      <p>These may include:</p>
      <ul>
        <li>Cloudflare for infrastructure and backend services.</li>
        <li>Pterodactyl for hosting management.</li>
        <li>Discord for community access and account verification.</li>
        <li>Infrastructure and networking providers.</li>
      </ul>
      <p>Third-party services are subject to their own terms, policies, and availability.</p>
      <p>Everfield is not responsible for independent outages or decisions made by third-party providers.</p>

      <h2>10. Intellectual Property</h2>
      <p>Everfield's branding, website design, original software, logos, and other proprietary materials belong to Aivink, Everfield, or their respective owners, depending on the applicable ownership rights.</p>
      <p>Everfield is a property of Aivink. Its branding and associated materials may not be copied, redistributed, or commercially exploited without appropriate authorization.</p>
      <p>You retain ownership of content and software that you independently create and upload, subject to any applicable third-party licenses.</p>

      <h2>11. Limitation of Liability</h2>
      <p>To the maximum extent permitted by applicable law, Everfield, Aivink, and their respective operators shall not be liable for:</p>
      <ul>
        <li>Loss of data or files.</li>
        <li>Lost profits or business opportunities.</li>
        <li>Service interruptions or downtime.</li>
        <li>Hardware or infrastructure failures.</li>
        <li>Unauthorized access resulting from circumstances outside our reasonable control.</li>
        <li>Issues caused by third-party providers.</li>
        <li>Damage arising from misuse of hosting services.</li>
      </ul>
      <p>Nothing in these terms excludes liability that cannot legally be excluded under applicable law.</p>

      <h2>12. Changes to These Terms</h2>
      <p>We may update these Terms of Service from time to time.</p>
      <p>Updated terms will be published on our website with a revised Last Updated date.</p>
      <p>Continued use of Everfield after updated terms become effective constitutes acceptance of the revised terms, to the extent permitted by applicable law.</p>

      <h2>13. Governing Law</h2>
      <p>These Terms of Service shall be governed by the applicable laws relevant to the operation of Everfield and Aivink, subject to mandatory consumer protection laws and other applicable legal requirements.</p>
      <p>Any disputes shall be handled by the competent courts of the applicable jurisdiction.</p>

      <h2>14. Contact</h2>
      <p>For questions regarding these Terms of Service, contact us through:</p>
      <ul>
        <li>Everfield Website: <a href="https://everfields.xyz/">https://everfields.xyz/</a></li>
        <li>Everfield Discord: <a href="https://discord.gg/T76DDMyCAg" target="_blank" rel="noopener noreferrer">https://discord.gg/T76DDMyCAg</a></li>
        <li>Parent Organization: <a href="https://aivink.xyz/" target="_blank" rel="noopener noreferrer">https://aivink.xyz/</a></li>
      </ul>
      <p><strong>Everfield Hosting</strong><br />A subsidiary project and property of Aivink.</p>
    `,
  },
  privacy: {
    id: 'privacy',
    label: 'Privacy Policy',
    path: '/privacy',
    effectiveDate: EFFECTIVE_DATE,
    lastUpdated: LAST_UPDATED,
    description:
      'Read the Everfield Hosting Privacy Policy to learn what information is collected, how it is used and stored, and how it may be shared.',
    body: `
      <p>Everfield Hosting ("Everfield", "we", "us", or "our") is a hosting project and property of Aivink ("Aivink").</p>
      <p>Everfield operates under Aivink and is committed to handling personal information responsibly and transparently.</p>
      <p>This Privacy Policy explains how information is collected, used, stored, and shared when you visit our website, join our Discord community, register for hosting, or use our services.</p>

      <h2>1. Information We Collect</h2>
      <p>We may collect and process the following categories of information.</p>

      <h3>1.1 Account Information</h3>
      <p>When you register for Everfield, we may collect:</p>
      <ul>
        <li>Discord user ID.</li>
        <li>Discord username and related account information.</li>
        <li>Hosting account username.</li>
        <li>Pterodactyl account identifiers.</li>
        <li>Account registration information.</li>
        <li>Account status and hosting eligibility information.</li>
      </ul>

      <h3>1.2 Hosting Information</h3>
      <p>When you use our hosting services, we may process:</p>
      <ul>
        <li>Server names and identifiers.</li>
        <li>Server configurations.</li>
        <li>Resource usage information.</li>
        <li>CPU and memory consumption.</li>
        <li>Storage usage.</li>
        <li>Server activity and operational logs.</li>
        <li>Uploaded files and application data.</li>
        <li>Server-related network information, including IP addresses where available.</li>
      </ul>

      <h3>1.3 Technical Information</h3>
      <p>We may automatically collect certain technical information, including:</p>
      <ul>
        <li>IP addresses.</li>
        <li>Browser information.</li>
        <li>Device and operating system information.</li>
        <li>Access timestamps.</li>
        <li>Request and connection logs.</li>
        <li>Security and diagnostic information.</li>
      </ul>
      <p>This information helps us maintain infrastructure security and investigate technical issues.</p>

      <h3>1.4 Discord Information</h3>
      <p>Everfield uses Discord for community management and hosting eligibility verification.</p>
      <p>We may process your Discord user ID and relevant account information to:</p>
      <ul>
        <li>Verify your membership in our Discord community.</li>
        <li>Check whether you have the required Discord role.</li>
        <li>Associate your Discord account with your Pterodactyl hosting account.</li>
        <li>Prevent duplicate registrations and abuse.</li>
        <li>Manage access to hosting services.</li>
      </ul>

      <h3>Discord and Pterodactyl Account Association</h3>
      <p>When you register for Everfield, your Discord user ID may be linked to your Pterodactyl hosting username or account identifier.</p>
      <p>This association allows us to identify which hosting account belongs to a particular Discord user and supports account verification, hosting eligibility checks, administrative operations, and abuse prevention.</p>
      <p>This association may be maintained within Everfield's backend databases and related hosting management systems.</p>
      <p>We do not need access to your Discord password to perform these operations.</p>

      <h2>2. How We Use Your Information</h2>
      <p>We use collected information for legitimate operational purposes, including:</p>
      <ul>
        <li>Creating and managing hosting accounts.</li>
        <li>Providing hosting services.</li>
        <li>Authenticating users.</li>
        <li>Verifying Discord membership and eligibility.</li>
        <li>Linking Discord accounts with hosting accounts.</li>
        <li>Managing server allocations.</li>
        <li>Monitoring infrastructure health and resource consumption.</li>
        <li>Detecting fraudulent activity and abuse.</li>
        <li>Enforcing our Terms of Service.</li>
        <li>Troubleshooting technical problems.</li>
        <li>Protecting our infrastructure and other users.</li>
        <li>Communicating important service announcements.</li>
        <li>Supporting Aivink's operational oversight of Everfield.</li>
      </ul>
      <p>We do not sell personal information to third parties.</p>

      <h2>3. How Information Is Stored</h2>
      <p>Everfield uses infrastructure and hosting management systems to operate its services.</p>
      <p>Depending on the information involved, data may be processed or stored through:</p>
      <ul>
        <li>Cloudflare infrastructure and backend services.</li>
        <li>Pterodactyl hosting management infrastructure.</li>
        <li>Everfield's application databases.</li>
        <li>Hosting nodes and associated storage systems.</li>
        <li>Discord and its associated services.</li>
        <li>Infrastructure and operational systems managed by Aivink.</li>
      </ul>
      <p>Account association information, including Discord identifiers and Pterodactyl hosting usernames, may be stored by Everfield to maintain account relationships.</p>
      <p>As Everfield operates under Aivink, authorized Aivink personnel may have access to relevant operational information when necessary for infrastructure administration, security, maintenance, and management.</p>
      <p>We take reasonable measures to protect information against unauthorized access, disclosure, alteration, and destruction.</p>
      <p>However, no internet-based system can guarantee absolute security.</p>

      <h2>4. Information Sharing</h2>
      <p>We do not sell or rent your personal information.</p>
      <p>Information may be shared with third parties or within the Aivink organization only when reasonably necessary for operating, securing, or providing our services.</p>
      <p>These parties may include:</p>
      <ul>
        <li><strong>Aivink:</strong> Our parent organization, which may oversee Everfield's operations, infrastructure, administration, and security.</li>
        <li><strong>Cloudflare:</strong> For backend infrastructure and related services.</li>
        <li><strong>Pterodactyl infrastructure operators:</strong> For hosting management.</li>
        <li><strong>Discord:</strong> For community and account verification.</li>
        <li><strong>Infrastructure providers:</strong> Where necessary to operate hosting services.</li>
      </ul>
      <p>We may also disclose information when required by applicable law, valid legal requests, or when necessary to protect the rights, security, and safety of Everfield, Aivink, our users, or others.</p>

      <h2>5. Server Files and Content</h2>
      <p>Files and applications uploaded to your hosting server are stored as part of providing the hosting service.</p>
      <p>You are responsible for the content you upload and execute.</p>
      <p>Everfield may access or process server-related information when reasonably necessary for:</p>
      <ul>
        <li>Infrastructure maintenance.</li>
        <li>Security investigations.</li>
        <li>Abuse prevention.</li>
        <li>Troubleshooting.</li>
        <li>Enforcing our Terms of Service.</li>
        <li>Responding to valid legal obligations.</li>
      </ul>
      <p>Authorized infrastructure administrators, including relevant Aivink personnel, may have access to server-related information where necessary for operational purposes.</p>
      <p>We do not promise that server content is private from infrastructure administrators or that hosting services provide end-to-end encryption.</p>
      <p>You should not store sensitive personal information, passwords, or confidential material on your hosting server unless you have independently implemented appropriate security protections.</p>

      <h2>6. Data Retention</h2>
      <p>We retain information only for as long as reasonably necessary for the purposes described in this Privacy Policy, subject to applicable legal obligations.</p>
      <p>Account information may be retained while your account remains active.</p>
      <p>Certain information may be retained after account termination when necessary for:</p>
      <ul>
        <li>Security investigations.</li>
        <li>Abuse prevention.</li>
        <li>Dispute resolution.</li>
        <li>Legal compliance.</li>
        <li>Enforcing our Terms of Service.</li>
      </ul>
      <p>Server files may be removed when a hosting account or server is deleted or terminated.</p>
      <p>Account association records, including Discord and Pterodactyl account identifiers, may be retained when reasonably necessary for security, administrative, or legal purposes.</p>
      <p>We cannot guarantee recovery of information after deletion.</p>

      <h2>7. Your Privacy Rights</h2>
      <p>Depending on your location and applicable laws, you may have rights to:</p>
      <ul>
        <li>Request access to personal information we hold about you.</li>
        <li>Request correction of inaccurate information.</li>
        <li>Request deletion of certain personal information.</li>
        <li>Object to or restrict certain processing.</li>
        <li>Request information about how your data is used.</li>
        <li>Withdraw consent where processing is based on consent.</li>
      </ul>
      <p>To exercise an applicable privacy right, contact us through our official Discord community or website.</p>
      <p>We may request reasonable information to verify your identity before processing a request.</p>
      <p>Privacy-related requests may be handled by Everfield or the appropriate Aivink personnel responsible for privacy administration.</p>

      <h2>8. Cookies and Website Technologies</h2>
      <p>Our website and infrastructure may use cookies or similar technologies for purposes such as:</p>
      <ul>
        <li>Maintaining sessions.</li>
        <li>Authentication.</li>
        <li>Security.</li>
        <li>Preventing abuse.</li>
        <li>Website functionality.</li>
      </ul>
      <p>Third-party services integrated into our website may also use their own cookies or technologies.</p>
      <p>You can manage cookies through your browser settings. Disabling certain cookies may affect website functionality.</p>

      <h2>9. International Data Processing</h2>
      <p>Everfield may use infrastructure located in different countries.</p>
      <p>Our hosting infrastructure may operate across multiple geographical regions, including Mexico and Chile.</p>
      <p>Consequently, certain information may be processed or stored outside your country of residence.</p>
      <p>Aivink and Everfield may use international infrastructure providers to maintain service availability and operational functionality.</p>
      <p>Where required, we will take appropriate measures for international data transfers in accordance with applicable privacy laws.</p>

      <h2>10. Children's Privacy</h2>
      <p>Everfield is not specifically designed for children.</p>
      <p>Users must satisfy the minimum age requirements imposed by applicable laws and the third-party services used to access Everfield.</p>
      <p>We do not knowingly collect personal information from children in violation of applicable law.</p>
      <p>If you believe a child has provided personal information inappropriately, please contact us so that we can investigate.</p>

      <h2>11. Third-Party Services</h2>
      <p>Our website and services may link to or integrate with third-party platforms.</p>
      <p>These platforms maintain their own privacy policies and data-handling practices.</p>
      <p>Everfield is not responsible for the privacy practices of external services.</p>
      <p>We recommend reviewing their policies before using them.</p>

      <h2>12. Changes to This Privacy Policy</h2>
      <p>We may update this Privacy Policy as our infrastructure, services, or legal requirements change.</p>
      <p>Updated policies will be published on our website, accompanied by a revised Last Updated date.</p>
      <p>Continued use of Everfield after changes become effective will be subject to the revised policy, where permitted by applicable law.</p>

      <h2>13. Contact Us</h2>
      <p>For privacy-related questions, data requests, or concerns, contact us through:</p>
      <ul>
        <li>Everfield Website: <a href="https://everfields.xyz/">https://everfields.xyz/</a></li>
        <li>Everfield Discord: <a href="https://discord.gg/T76DDMyCAg" target="_blank" rel="noopener noreferrer">https://discord.gg/T76DDMyCAg</a></li>
        <li>Parent Organization: <a href="https://aivink.xyz/" target="_blank" rel="noopener noreferrer">https://aivink.xyz/</a></li>
      </ul>
      <p>Privacy-related requests may be directed to Everfield for handling by the appropriate personnel within Aivink.</p>
      <p><strong>Everfield Hosting</strong><br />A subsidiary project and property of Aivink.</p>
      <p>Your privacy matters to us.</p>
    `,
  },
};
