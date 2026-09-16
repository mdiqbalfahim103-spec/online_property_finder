from django.core.management.base import BaseCommand
from properties.models import BlogPost, ExecutiveTeamMember


class Command(BaseCommand):
    help = 'Seeds database with executive team members and Bangladeshi real estate blog articles'

    def handle(self, *args, **options):
        self.stdout.write('Seeding executive team members...')

        team_data = [
            {
                'name': 'Alexander Wright',
                'role_title': 'Chief Executive Officer & Founder',
                'bio': 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
                'image_url': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
                'display_order': 1,
            },
            {
                'name': 'Marcus Sterling',
                'role_title': 'Head of Architecture & Design',
                'bio': 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
                'image_url': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
                'display_order': 2,
            },
            {
                'name': 'Elena Rostova',
                'role_title': 'Chief Operations & Leasing Officer',
                'bio': 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
                'image_url': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
                'display_order': 3,
            },
            {
                'name': 'David Chen',
                'role_title': 'VP of Technology & Product',
                'bio': 'Pioneered AI-driven valuation systems and frictionless lease contracts for over 150,000 real estate transactions.',
                'image_url': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
                'display_order': 4,
            },
        ]

        for member in team_data:
            obj, created = ExecutiveTeamMember.objects.update_or_create(
                name=member['name'],
                defaults=member,
            )
            action = 'Created' if created else 'Updated'
            self.stdout.write(f'{action} team member: {obj.name}')

        self.stdout.write('Seeding Bangladeshi real estate blog articles...')

        blog_data = [
            {
                'title': 'The Urban Renaissance: How 2026 Architectural Shifts Are Reshaping Dhaka Luxury Living',
                'slug': 'urban-renaissance-dhaka-luxury-living',
                'excerpt': 'Explore how sustainable biomaterials, smart climate control grids, and rooftop green sanctuaries in Gulshan, Banani, and Bashundhara are setting new benchmarks for metropolitan homes.',
                'content': '''Urban architecture in Dhaka has entered a profound evolutionary phase. No longer defined solely by concrete blocks and reflective curtain glass, luxury residential developments across Gulshan, Banani, and Baridhara Diplomatic Zone are actively recalibrating around biophilic harmony, energy efficiency, and human-first spatial ergonomics.

### The Rise of Engineered Biomaterials and Smart Shading
Across prime metropolitan corridors in North Dhaka, leading real estate developers are introducing cross-laminated timber detailing, thermal-break double glazing, and automated exterior louvers that mitigate intense tropical heat gain. These advanced materials provide exceptional seismic stability while drastically reducing building HVAC electrical load during hot summer months.

> "Modern luxury in Dhaka is no longer measured solely by square footage or imported Italian marble, but by indoor air purification, acoustic isolation from street traffic, and seamless private green balconies."

### Micro-Grid Solar Integration in Purbachal
In new expansion sectors such as Purbachal New Town and Bashundhara Residential Area, high-rise projects are incorporating rooftop solar arrays and localized battery banks. These systems power common area lighting and backup water filtration plants sustainably, ensuring uninterrupted urban comfort.

### Key Takeaways for Homebuyers & Investors in Bangladesh:
- **Resilience Valuation:** Properties engineered with rainwater harvesting and solar backup trade at a 12-16% premium in prime Dhaka zones.
- **Biophilic Living:** Verified vertical gardens and natural cross-ventilation have become top priorities for corporate executives and NRBs (Non-Resident Bangladeshis).
- **Long-term Value Preservation:** RAJUK-compliant green certified residences consistently outperform general market price indices.''',
                'category': 'Market Trends',
                'author_name': 'Alexander Wright',
                'read_time': '6 min read',
                'image_url': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
                'tags': ['Dhaka', 'Architecture', 'Urban Living', 'Sustainability'],
            },
            {
                'title': 'Maximizing Rental Yields in Emerging Transit Corridors Along Dhaka Metro Rail',
                'slug': 'maximizing-rental-yields-dhaka-metro-rail',
                'excerpt': 'Comprehensive quantitative analysis on rental yield dynamics, tenant retention factors, and high-growth transit-oriented developments near MRT Line-6 stations.',
                'content': '''Navigating property investments in Dhaka requires balancing yield capitalization against tenant liquidity. With MRT Line-6 operating seamlessly from Uttara to Motijheel, transit-oriented neighborhoods like Mirpur, Agargaon, and Farmgate are experiencing unprecedented demand from corporate professionals seeking rapid, traffic-free commutes.

### Identifying High-Velocity Transit Nodes
The strongest rental yield performances in 2026 emerge within a 5-10 minute walking perimeter of Metro Rail stations. In areas like Mirpur DOHS and Shewrapara, properties show net capitalization rates of 7.2% to 8.5%, compared to 3.5% in legacy high-cost enclaves.

### Tenant Retention Dynamics in Urban Bangladesh
Frequent turnover remains a key friction point for property owners. By outfitting apartments with pre-installed fiber internet lines, backup generators, modern sanitary fittings, and electronic access systems, landlords in Uttara and Dhanmondi report tenancy renewal rates above 85%.

### Strategic Investor Takeaways:
- **Prioritize MRT Line Hubs:** Look for apartments located within 600 meters of operational and upcoming metro stations.
- **Smart Lease Structuring:** Utilize written, registered lease contracts with clear advance deposit terms to ensure financial clarity.
- **Turnkey Semi-Furnished Units:** Furnishing with air conditioning, kitchen cabinets, and geysers increases rental rates by up to 25%.''',
                'category': 'Smart Investing',
                'author_name': 'Marcus Sterling',
                'read_time': '5 min read',
                'image_url': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=80',
                'tags': ['Dhaka Metro', 'Investing', 'Rental Yield', 'Transit'],
            },
            {
                'title': 'Biophilic Interior Design for High-Density Condos in Banani and Dhanmondi',
                'slug': 'biophilic-interior-design-condos-banani-dhanmondi',
                'excerpt': 'How indoor cascading foliage, sunlight channeling, and organic Sylhet slate textures transform crowded Dhaka city apartments into serene private sanctuaries.',
                'content': '''High-density urban living in Dhaka often cuts residents off from nature and open green fields. Biophilic interior design counteracts this strain by introducing living flora, natural textures, and acoustic insulation into modern apartment interiors.

### Hydroponic Indoor Living Walls
Contemporary green walls in luxury Dhanmondi penthouses utilize recirculating water drip systems. Plants such as Boston Ferns and Golden Pothos actively filter urban particulate matter while balancing indoor humidity during both monsoon and dry winter seasons.

### Channeling Natural Daylight
Strategically angled low-iron glazed glass and transom openings allow natural light to filter deep into open-plan dining and living halls, reducing artificial lighting consumption and enhancing daily occupant well-being.

### Design Principles:
- **Material Authenticity:** Locally sourced Chittagong teak, Sylhet black stone, and woven jute textiles provide both aesthetic warmth and natural acoustic dampening.
- **Balcony Micro-Sanctuaries:** Transforming exterior verandas into shaded herb and floral gardens creates a relaxing buffer from city noise.
- **Circadian Illumination:** Combining warm 2700K twilight fixtures with daylight mimicry promotes restful sleep.''',
                'category': 'Architecture & Design',
                'author_name': 'Elena Rostova',
                'read_time': '5 min read',
                'image_url': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
                'tags': ['Interior', 'Biophilic', 'Wellness', 'Dhaka Living'],
            },
            {
                'title': 'Digital Tenancy & Security Deposit Transparency: Transforming the Bangladeshi Rental Market',
                'slug': 'digital-tenancy-security-deposit-bangladesh',
                'excerpt': 'Understanding digital tenancy agreements, bank transfer escrow safeguards, and transparent property maintenance protocols for tenants and landlords in Bangladesh.',
                'content': '''Renting residential property in Dhaka and Chattogram has historically relied on informal verbal agreements, manual receipts, and unstandardized advance deposit return practices. Modern digital property management platforms are revolutionizing this sector through verified online tenancy agreements and digital payment tracking.

### Streamlined Advance Deposit Protocols
Instead of ambiguous deductions at the end of a lease, standardized digital move-in checklists and photographic condition records establish clear expectations between landlord and tenant from day one.

### Instantaneous Online Rent Payments via bKash, Nagad & Bank Transfer
Modern tenants expect frictionless rent remittance. Direct integration with Bangladeshi mobile financial services and national payment switches allows automated digital receipt generation, complete statement archives, and effortless reconciliation for multi-property owners.

### Key Benefits:
- **Dispute-Free Move-Outs:** Timestamped inspection photos eliminate misunderstandings during tenancy transitions.
- **Automatic Rent Receipts:** Landlords and tenants retain permanent digital tax-compliant records.
- **Structured Maintenance Tickets:** Maintenance requests can be submitted with pictures and tracked from pending to resolved.''',
                'category': 'Tenant Guide',
                'author_name': 'David Chen',
                'read_time': '7 min read',
                'image_url': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80',
                'tags': ['Tenancy', 'Legal', 'bKash', 'Bangladesh Real Estate'],
            },
            {
                'title': 'Navigating Legal Due Diligence When Purchasing Land or Apartments in Bangladesh',
                'slug': 'legal-due-diligence-purchasing-property-bangladesh',
                'excerpt': 'Essential checklist for title deed verification, CS/SA/RS/BS Porcha scrutiny, mutation certificates, and RAJUK/CDA layout approvals before signing.',
                'content': '''Acquiring real estate in Bangladesh represents a landmark financial commitment. Conducting rigorous legal due diligence protects buyers from encumbrances, inheritance disputes, and unauthorized constructions.

### Understanding Title Records & Land Surveys
Before executing any earnest money agreement (Baina Nama), verify the unbroken 25-year chain of title ownership:
1. **Title Deed (Mool Dalil) & Bia Deeds:** Examine the registered ownership deeds and preceding sale records at the sub-registry office.
2. **Khatiyan & Porcha Records:** Inspect CS (Cadastral Survey), SA (State Acquisition), RS (Revisional Survey), and latest BS/City Jorip records to confirm land classification.
3. **Mutation Certificate & Dakhila:** Ensure the seller has updated mutation records with the relevant AC Land office and holds current land development tax (Khajna) receipts.

### Regulatory Approvals: RAJUK, CDA, and KDA
When purchasing an apartment unit, always inspect the statutory building plan approval from the relevant development authority (such as RAJUK in Dhaka or CDA in Chittagong). Verify that the constructed floor, setbacks, and structural cantilevers conform strictly to the approved blueprint.

### Crucial Steps for Peace of Mind:
- **Non-Encumbrance Certificate (NEC):** Obtain an official 12-to-25 year NEC from the Sub-Registry office to ensure the asset is not mortgaged to a financial institution.
- **Registered Baina:** Always execute a registered deed of agreement for sale rather than an informal notary bond.''',
                'category': 'Legal & Due Diligence',
                'author_name': 'Alexander Wright',
                'read_time': '8 min read',
                'image_url': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
                'tags': ['Legal', 'RAJUK', 'Due Diligence', 'Dhaka Land'],
            },
            {
                'title': 'Commercial Real Estate Outlook: Chattogram Port Expansion & Agrabad Office Hubs',
                'slug': 'commercial-real-estate-chattogram-agrabad-hubs',
                'excerpt': 'How industrial growth around the Karnaphuli Tunnel, Mirsarai Bangabandhu Hi-Tech Park, and deep-sea port terminals is catalyzing commercial property values in Chittagong.',
                'content': '''Chattogram is cementing its status as South Asia\'s premier maritime trade and logistics gateway. Major national infrastructure landmarks, including the Bangabandhu Sheikh Mujibur Rahman Tunnel under the Karnaphuli River and the Bay Terminal expansion, are driving commercial real estate demand across Agrabad, Nasirabad, and GEC Circle.

### Grade-A Corporate Office Demand
International shipping lines, freight forwarders, and banking institutions are upgrading to Grade-A corporate towers featuring high-speed elevators, centralized HVAC, and VRF cooling systems. These corporate assets deliver steady long-term lease yields backed by multinational covenants.

### Logistics Warehousing in Outer Corridors
With the Dhaka-Chattogram economic corridor expanding, modern logistics hubs with high ceiling clearances and automated loading bays near Sitakunda and Mirsarai are experiencing robust investor capital inflows.

### Strategic Highlights:
- **Prime Locations:** Agrabad C/A continues to command top commercial rents for financial institutions.
- **Infrastructure Dividends:** Proximity to the Karnaphuli Tunnel has opened up industrial and warehousing opportunities on the Anwara shore.''',
                'category': 'Commercial Real Estate',
                'author_name': 'Marcus Sterling',
                'read_time': '6 min read',
                'image_url': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
                'tags': ['Chattogram', 'Commercial', 'Logistics', 'Investment'],
            },
        ]

        for blog in blog_data:
            obj, created = BlogPost.objects.update_or_create(
                slug=blog['slug'],
                defaults=blog,
            )
            action = 'Created' if created else 'Updated'
            self.stdout.write(f'{action} blog post: {obj.title}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded executive team and blogs.'))
