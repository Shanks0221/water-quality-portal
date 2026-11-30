const AQUA_DATA = {
    waterBodies: [
        {
            id: "bellandur-lake",
            name: "Bellandur Lake",
            altNames: "Bellanduru Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru East",
            coordinates: [12.9372, 77.6695],
            area: "~361 hectares (892 acres)",
            catchment: "Koramangala–Challaghatta (KC) Valley",
            condition: "Critical",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-18",
            dataConfidence: "Official Monitoring + Active Rejuvenation",
            agencies: ["Bangalore Development Authority (BDA)", "BWSSB", "KSPCB", "BBMP"],
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Bengaluru's largest lake and key link in the Koramangala–Challaghatta valley chain, undergoing large-scale desilting, wetland development, and sewage diversion.",
            overview: {
                history: "Originally built during the Kempegowda era as an irrigation and rainwater harvesting tank, Bellandur Lake anchors the downstream drainage of southeastern Bengaluru.",
                importance: "Acts as a major flood-buffering detention basin for the KC Valley watershed and feeds Varthur Lake downstream before joining the Dakshina Pinakini basin.",
                ecology: "Supports migratory waterfowl, wetland reeds, and riparian biodiversity when dissolved oxygen is maintained, though historic nutrient loads caused severe eutrophication.",
                uses: "Flood attenuation, groundwater recharge, treated wastewater ecological polishing, and urban biodiversity habitat.",
                communities: "Bellandur, Yemlur, Iblur, Agara, Challaghatta, and downstream agricultural villages."
            },
            waterQuality: {
                station: "KSPCB Outlet & Weir Monitoring Point (KC Valley)",
                samplingDate: "2026-09-14",
                source: "Karnataka State Pollution Control Board (KSPCB) / CPCB NWMP Benchmark",
                standardUsed: "CPCB Class D (Propagation of Wildlife & Fisheries) & Class E",
                parameters: [
                    { name: "pH", value: 7.6, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Measures acidity or alkalinity. Neutral values between 6.5 and 8.5 support aquatic life." },
                    { name: "Dissolved Oxygen (DO)", value: 2.1, unit: "mg/L", standard: "≥ 4.0 mg/L (Class D)", status: "Below Standard", explain: "Oxygen available for fish and aquatic organisms. Low DO indicates high organic waste decomposition." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 28.0, unit: "mg/L", standard: "≤ 3.0 mg/L (Class B/C)", status: "Elevated", explain: "Amount of oxygen microbes consume breaking down organic sewage; high values signal untreated inflow." },
                    { name: "Total Dissolved Solids (TDS)", value: 640, unit: "mg/L", standard: "≤ 2100 mg/L (Class E)", status: "Within Limit", explain: "Dissolved salts and minerals in the water column." }
                ]
            },
            officialIssues: [
                "Legacy nutrient-rich silt accumulation on the lakebed requiring phased de-watering and desilting.",
                "Occasional untreated domestic sewage bypass during peak monsoon stormwater surges.",
                "Invasive macrophyte growth (water hyacinth) in high-nutrient inlet zones."
            ],
            timeline: [
                { date: "2017–2019", title: "NGT Monitoring & Joint Action Plan", desc: "National Green Tribunal constituted monitoring committees directing strict sewage diversion and STP commissioning." },
                { date: "2021–2024", title: "De-watering & Desilting Operations", desc: "BDA initiated phased lakebed desilting, bund strengthening, and constructed wetland bays at major inlets." },
                { date: "2025–2026", title: "STP Network Integration & Wetland Planting", desc: "BWSSB expanded upstream STP capacity in KC Valley to curtail raw sewage entry." }
            ],
            sources: [
                { label: "Karnataka State Pollution Control Board (KSPCB)", url: "https://kspcb.karnataka.gov.in" },
                { label: "Central Pollution Control Board (CPCB) Water Quality Criteria", url: "https://cpcb.nic.in" }
            ]
        },
        {
            id: "varthur-lake",
            name: "Varthur Lake",
            altNames: "Varthuru Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru East",
            coordinates: [12.9429, 77.7418],
            area: "~180 hectares (445 acres)",
            catchment: "Lower KC Valley / Dakshina Pinakini",
            condition: "Critical",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-12",
            dataConfidence: "Official Monitoring + Rejuvenation Records",
            agencies: ["Bangalore Development Authority (BDA)", "BWSSB", "KSPCB"],
            image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Second-largest lake in Bengaluru receiving outflows from Bellandur Lake; currently undergoing embankment reconstruction, desilting, and sewage diversion.",
            overview: {
                history: "Constructed over a thousand years ago during the Ganga dynasty era to support agriculture across Varthur and surrounding eastern settlements.",
                importance: "Serves as the terminal urban lake in the KC Valley cascade before water flows into the Dakshina Pinakini river system.",
                ecology: "Historically sustained diverse wetland birds, amphibians, and peri-urban agro-ecosystems.",
                uses: "Groundwater recharge, stormwater retention, and downstream agricultural irrigation.",
                communities: "Varthur, Whitefield, Gunjur, Ramagondanahalli, and Siddapura."
            },
            waterQuality: {
                station: "KSPCB Varthur Lake Outlet Station",
                samplingDate: "2026-09-14",
                source: "KSPCB Surface Water Monitoring Bulletin",
                standardUsed: "CPCB Class D & E Surface Water Standards",
                parameters: [
                    { name: "pH", value: 7.5, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Near-neutral pH suitable for aquatic ecosystems." },
                    { name: "Dissolved Oxygen (DO)", value: 2.4, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Below Standard", explain: "Low oxygen driven by upstream organic loading and algal decomposition." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 24.0, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Indicates persistent organic pollution load requiring STP interception." }
                ]
            },
            officialIssues: [
                "Downstream transfer of nutrient load and froth during turbulent spillway discharges.",
                "Encroachment pressure along feeder storm-water drains (rajakaluves).",
                "Silt deposition reducing live flood-storage capacity."
            ],
            timeline: [
                { date: "2020", title: "BDA Rejuvenation DPR Approved", desc: "Detailed project report initiated for desilting, diversion channel works, and peripheral walkway bunds." },
                { date: "2024–2026", title: "Bund & Diversion Channel Civil Works", desc: "Ongoing excavation of legacy sludge and construction of diversion drains to isolate sewage." }
            ],
            sources: [
                { label: "KSPCB Lake Water Quality Reports", url: "https://kspcb.karnataka.gov.in" },
                { label: "BDA Lake Rejuvenation Cell", url: "https://bdabangalore.org" }
            ]
        },
        {
            id: "jakkur-lake",
            name: "Jakkur Lake",
            altNames: "Jakkuru Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Yelahanka",
            coordinates: [13.0785, 77.6114],
            area: "~65 hectares (160 acres)",
            catchment: "Yelahanka–Hebbal Valley",
            condition: "Healthy",
            restorationStatus: "Completed",
            lastUpdated: "2026-10-20",
            dataConfidence: "Verified Multi-Agency & Citizen Model",
            agencies: ["BBMP", "BWSSB", "Jalaposhan Trust", "KSPCB"],
            image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Nationally recognized urban lake restoration model integrating a BWSSB Sewage Treatment Plant with a constructed wetland that polishes water before lake entry.",
            overview: {
                history: "A traditional 200-year-old irrigation tank in northern Bengaluru that suffered severe sewage inflow in the 2000s before undergoing pioneering ecological restoration.",
                importance: "Demonstrates how secondary-treated STP water passed through a shallow reed-bed constructed wetland can sustainably maintain perennial lake levels.",
                ecology: "Home to over 160 resident and migratory bird species, otters, turtles, and native wetland flora.",
                uses: "Groundwater recharge for Yelahanka borewells, sustainable traditional fishing livelihoods, biodiversity conservation, and public recreation.",
                communities: "Jakkur, Sampigehalli, Amruthahalli, and Yelahanka."
            },
            waterQuality: {
                station: "Jakkur Main Basin (Post-Constructed Wetland)",
                samplingDate: "2026-09-22",
                source: "KSPCB & Public Ecological Monitoring Records",
                standardUsed: "CPCB Class D (Wildlife & Fisheries)",
                parameters: [
                    { name: "pH", value: 7.8, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Healthy alkaline-neutral balance supporting fish and birdlife." },
                    { name: "Dissolved Oxygen (DO)", value: 6.4, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Healthy", explain: "Well-oxygenated water capable of sustaining native fish populations." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 4.8, unit: "mg/L", standard: "≤ 3.0–6.0 mg/L", status: "Moderate", explain: "Constructed wetlands dramatically cut BOD compared to raw inflows." }
                ]
            },
            officialIssues: [
                "Requires continuous maintenance of wetland reed beds to prevent nutrient saturation.",
                "Seasonal monitoring needed at stormwater bypass gates during heavy rains."
            ],
            timeline: [
                { date: "2011–2014", title: "BDA Rejuvenation & Constructed Wetland", desc: "Desilted lakebed, created islands, and integrated BWSSB STP outflow through a multi-cell wetland." },
                { date: "2015–Present", title: "Community Co-Management", desc: "Citizen group Jalaposhan works alongside BBMP for biodiversity monitoring, cleanups, and livelihood stewardship." }
            ],
            sources: [
                { label: "KSPCB Monitoring Data", url: "https://kspcb.karnataka.gov.in" },
                { label: "BBMP Lakes Department", url: "https://bbmp.gov.in" }
            ]
        },
        {
            id: "ulsoor-lake",
            name: "Ulsoor Lake",
            altNames: "Halasuru Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru East",
            coordinates: [12.9817, 77.6194],
            area: "~50 hectares (123 acres)",
            catchment: "Central Bengaluru / KC Valley Headwaters",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-05",
            dataConfidence: "Official Monitoring",
            agencies: ["BBMP", "BWSSB", "KSPCB", "Madras Engineer Group (MEG)"],
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Historic central Bengaluru lake dotted with wooded islands, balancing heavy urban stormwater runoff with aeration and silt-trap interventions.",
            overview: {
                history: "Attributed to Kempegowda II and later expanded during the 19th century, Ulsoor Lake is one of the oldest surviving lakes in Bengaluru's core.",
                importance: "Crucial micro-climate regulator and stormwater retention tank in dense central Bengaluru.",
                ecology: "Wooded islands serve as urban roosting sanctuaries for cormorants, herons, egrets, and bats.",
                uses: "Recreational boating, rowing training, groundwater recharge, and urban green space.",
                communities: "Halasuru, Murphy Town, Indiranagar, and Cox Town."
            },
            waterQuality: {
                station: "KSPCB Ulsoor Lake Central & Inlet Monitoring",
                samplingDate: "2026-09-10",
                source: "KSPCB Water Quality Bulletin",
                standardUsed: "CPCB Class D Surface Water Criteria",
                parameters: [
                    { name: "pH", value: 7.7, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Within safe ecological pH range." },
                    { name: "Dissolved Oxygen (DO)", value: 4.5, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Within Limit", explain: "Maintained via mechanical aerators, though dips can occur after heavy rains." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 9.2, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Reflects urban stormwater wash-off and periodic drain seepage." }
                ]
            },
            officialIssues: [
                "First-flush urban stormwater carrying organic debris and plastics from surrounding commercial wards.",
                "Localized algal blooms during warm pre-monsoon months."
            ],
            timeline: [
                { date: "2016", title: "Oxygenation & Silt Trap Upgrades", desc: "BBMP installed floating aerators and upgraded inlet silt traps following a dissolved oxygen drop." },
                { date: "2024–2026", title: "Diversion Drain Strengthening", desc: "Periodic de-weeding and stormwater diversion upkeep by BBMP." }
            ],
            sources: [
                { label: "KSPCB Lake Quality Portal", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "sankey-tank",
            name: "Sankey Tank",
            altNames: "Sadashivanagar Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru North",
            coordinates: [13.0098, 77.5734],
            area: "~15 hectares (37 acres)",
            catchment: "Vrishabhavathi Upper Sub-Basin",
            condition: "Healthy",
            restorationStatus: "Completed",
            lastUpdated: "2026-10-15",
            dataConfidence: "Official Monitoring",
            agencies: ["BBMP", "KSPCB"],
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Man-made 19th-century reservoir in northwestern Bengaluru maintained with strict sewage isolation, walking trails, and active community vigilance.",
            overview: {
                history: "Constructed in 1882 by Col. Richard Hieram Sankey of the Madras Sappers to address severe water shortages following the 1877 famine.",
                importance: "Demonstrates effective urban lake protection where sewage lines are isolated from rainwater catchments.",
                ecology: "Supports painted storks, spot-billed pelicans, kingfishers, and mature lakeside tree cover.",
                uses: "Rainwater harvesting, local aquifer recharge, and community park.",
                communities: "Malleshwaram, Sadashivanagar, and Vyalikaval."
            },
            waterQuality: {
                station: "KSPCB Sankey Tank Monitoring Station",
                samplingDate: "2026-09-18",
                source: "KSPCB Surface Water Monitoring",
                standardUsed: "CPCB Class C / D",
                parameters: [
                    { name: "pH", value: 7.6, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Stable pH driven primarily by rainwater inflow." },
                    { name: "Dissolved Oxygen (DO)", value: 6.1, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Healthy", explain: "Good oxygen saturation supporting aquatic fauna." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 3.4, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Near Standard", explain: "Low organic load compared to most urban tanks." }
                ]
            },
            officialIssues: [
                "Managed immersion tank isolation and leaf-litter nutrient control."
            ],
            timeline: [
                { date: "1882", title: "Tank Constructed", desc: "Built to augment Bengaluru's drinking water supply." },
                { date: "2023–2025", title: "Bund & Walkway Conservation", desc: "BBMP carried out embankment stabilization and stormwater inlet screening." }
            ],
            sources: [
                { label: "KSPCB Water Quality Reports", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "kaikondrahalli-lake",
            name: "Kaikondrahalli Lake",
            altNames: "Kaikondrahalli Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru East",
            coordinates: [12.9125, 77.6744],
            area: "~19.5 hectares (48 acres)",
            catchment: "Bellandur–Agara Lake Series",
            condition: "Healthy",
            restorationStatus: "Completed",
            lastUpdated: "2026-10-14",
            dataConfidence: "Official + Citizen Stewardship",
            agencies: ["BBMP", "MAPSAS Trust", "KSPCB"],
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Benchmark citizen-municipality lake revival along Sarjapur Road featuring biodiversity islands, amphitheater, and active community governance.",
            overview: {
                history: "Once nearly dry and encroached in the late 2000s, Kaikondrahalli Lake was revived in 2011 through BBMP engineering and sustained citizen stewardship.",
                importance: "Upstream ecological buffer feeding into the Bellandur lake system.",
                ecology: "Documented habitat for over 80 bird species, butterflies, frogs, and native aquatic plants.",
                uses: "Stormwater retention, groundwater recharge, environmental education, and neighborhood recreation.",
                communities: "Kaikondrahalli, Kasavanahalli, Doddakannelli, and Haralur."
            },
            waterQuality: {
                station: "KSPCB Kaikondrahalli Lake Point",
                samplingDate: "2026-09-11",
                source: "KSPCB Monitoring Bulletin",
                standardUsed: "CPCB Class D",
                parameters: [
                    { name: "pH", value: 7.5, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Balanced pH levels." },
                    { name: "Dissolved Oxygen (DO)", value: 5.8, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Healthy", explain: "Healthy oxygen levels sustained by aquatic plants and rain inflow." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 4.5, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Moderate", explain: "Low organic load, though stormwater drains need constant screening." }
                ]
            },
            officialIssues: [
                "Rapid high-rise urbanization around Sarjapur Road straining feeder stormwater channels."
            ],
            timeline: [
                { date: "2011", title: "BBMP Ecological Rejuvenation", desc: "Lake desilted, fenced, and reshaped with shallow wetland zones." },
                { date: "2012–Present", title: "MAPSAS Co-Management", desc: "Resident trust oversees daily maintenance, biodiversity walks, and inlet monitoring." }
            ],
            sources: [
                { label: "BBMP Lakes Division", url: "https://bbmp.gov.in" },
                { label: "KSPCB Reports", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "hebbal-lake",
            name: "Hebbal Lake",
            altNames: "Hebbala Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru North",
            coordinates: [13.0456, 77.5868],
            area: "~60 hectares (150 acres)",
            catchment: "Hebbal Valley",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-09-30",
            dataConfidence: "Official Monitoring",
            agencies: ["BDA", "BWSSB", "KSPCB", "Karnataka Forest Department"],
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Major northern Bengaluru lake famous for its bird islands and 10 MLD tertiary treatment integration, balancing highway runoff and urban inflows.",
            overview: {
                history: "One of the three lakes created in 1537 by Kempegowda I, historically serving northern Bengaluru's agrarian communities.",
                importance: "Anchor of the Hebbal valley chain, linking Yelahanka upstream to Nagavara downstream.",
                ecology: "Renowned for large flocks of spot-billed pelicans, Eurasian spoonbills, and painted storks nesting on artificial islands.",
                uses: "Biodiversity sanctuary, groundwater recharge, and treated water storage.",
                communities: "Hebbal, Sahakarnagar, Nagavara, and Sanjaynagar."
            },
            waterQuality: {
                station: "KSPCB Hebbal Lake Monitoring Station",
                samplingDate: "2026-09-08",
                source: "KSPCB Lake Quality Data",
                standardUsed: "CPCB Class D",
                parameters: [
                    { name: "pH", value: 7.7, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Within normal freshwater range." },
                    { name: "Dissolved Oxygen (DO)", value: 4.8, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Within Limit", explain: "Supports fish and bird foraging." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 7.5, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Moderate organic load from urban catchment drains." }
                ]
            },
            officialIssues: [
                "Stormwater drain siltation and plastic wash-off near major arterial junctions."
            ],
            timeline: [
                { date: "2000s", title: "Indo-Norwegian Environment Programme", desc: "Early biomanipulation, desilting, and bird island creation." },
                { date: "2024–2026", title: "Inlet Diversion & Island Upkeep", desc: "Ongoing bund maintenance and sewage diversion monitoring." }
            ],
            sources: [
                { label: "KSPCB Monitoring Data", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "madiwala-lake",
            name: "Madiwala Lake",
            altNames: "Madiwala Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru South",
            coordinates: [12.9052, 77.6177],
            area: "~114 hectares (282 acres)",
            catchment: "Koramangala Valley",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-08",
            dataConfidence: "Official Monitoring",
            agencies: ["Karnataka Forest Department", "BWSSB", "BBMP", "KSPCB"],
            image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Expansive southern Bengaluru lake managed by the Forest Department, featuring a constructed wetland and rich winter migratory bird habitat.",
            overview: {
                history: "Built by the Cholas in the 10th–11th century, Madiwala Lake is one of southern Bengaluru's largest heritage water bodies.",
                importance: "Critical recharge basin for BTM Layout, Bannerghatta Road, and HSR Layout aquifers.",
                ecology: "Supports spot-billed pelicans, purple herons, coots, and wetland reeds.",
                uses: "Biodiversity park, flood moderation, and aquifer recharge.",
                communities: "BTM Layout, Madiwala, Bommanahalli, and Bilekahalli."
            },
            waterQuality: {
                station: "KSPCB Madiwala Lake Station",
                samplingDate: "2026-09-12",
                source: "KSPCB Surface Water Monitoring",
                standardUsed: "CPCB Class D",
                parameters: [
                    { name: "pH", value: 7.8, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Safe alkaline-neutral range." },
                    { name: "Dissolved Oxygen (DO)", value: 4.9, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Within Limit", explain: "Adequate dissolved oxygen for aquatic fauna." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 8.1, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Requires continuous operation of the inlet treatment system." }
                ]
            },
            officialIssues: [
                "Periodic weed proliferation near southern stormwater inlets.",
                "High urban runoff density from surrounding residential layouts."
            ],
            timeline: [
                { date: "2018–2021", title: "Constructed Wetland & STP Integration", desc: "Installed wetland treatment modules to filter incoming urban wastewater." },
                { date: "2025–2026", title: "Wetland Bed Rejuvenation", desc: "Maintenance of reed filters and bund walking paths." }
            ],
            sources: [
                { label: "KSPCB Lake Quality Reports", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "agara-lake",
            name: "Agara Lake",
            altNames: "Agara Kere",
            type: "Lake",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru South",
            coordinates: [12.9218, 77.6416],
            area: "~39 hectares (98 acres)",
            catchment: "KC Valley (Upstream of Bellandur)",
            condition: "Healthy",
            restorationStatus: "Completed",
            lastUpdated: "2026-10-10",
            dataConfidence: "Official + Citizen Monitoring",
            agencies: ["BBMP", "BWSSB", "KSPCB"],
            image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Restored urban lake in HSR Layout acting as an upstream ecological buffer before water flows into Bellandur Lake.",
            overview: {
                history: "An ancient Chola-era tank situated between Madiwala and Bellandur lakes in the Koramangala valley.",
                importance: "Intercepts and holds rainwater from HSR Layout and Jakkasandra before downstream discharge.",
                ecology: "Features wooded islands, wetland edges, and a vibrant resident bird population.",
                uses: "Flood buffering, groundwater recharge, and community green space.",
                communities: "HSR Layout, Agara, Koramangala, and Jakkasandra."
            },
            waterQuality: {
                station: "KSPCB Agara Lake Station",
                samplingDate: "2026-09-15",
                source: "KSPCB Monitoring Bulletin",
                standardUsed: "CPCB Class D",
                parameters: [
                    { name: "pH", value: 7.6, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Balanced freshwater pH." },
                    { name: "Dissolved Oxygen (DO)", value: 5.5, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Healthy", explain: "Good oxygenation supporting aquatic life." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 5.0, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Moderate", explain: "Substantially cleaner than downstream valley lakes." }
                ]
            },
            officialIssues: [
                "Monsoon overflow management into the Bellandur feeder canal."
            ],
            timeline: [
                { date: "2017–2020", title: "Comprehensive Lake Rejuvenation", desc: "Bund reconstruction, diversion drain strengthening, and wetland zone creation." }
            ],
            sources: [
                { label: "KSPCB Reports", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "hesaraghatta-lake",
            name: "Hesaraghatta Lake",
            altNames: "Hesaraghatta Reservoir",
            type: "Reservoir",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Rural",
            taluk: "Nelamangala",
            coordinates: [13.1444, 77.4847],
            area: "~450 hectares (at full tank level)",
            catchment: "Arkavathi River Basin",
            condition: "Data Limited",
            restorationStatus: "Planned",
            lastUpdated: "2026-08-25",
            dataConfidence: "Hydrological & Grassland Conservation Records",
            agencies: ["BWSSB", "Minor Irrigation Department", "Karnataka Forest Department"],
            image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Historic 1894 reservoir across the Arkavathi River; experiences sharp seasonal water-level fluctuations and anchors Karnataka's last remaining Bengaluru-area grassland ecosystem.",
            overview: {
                history: "Built in 1894 by Sir K. Seshadri Iyer (Dewan of Mysore) across the Arkavathi River to serve as Bengaluru's first piped drinking water reservoir.",
                importance: "Key upper-basin storage structure on the Arkavathi River and critical habitat for grassland raptors and migratory birds.",
                ecology: "Surrounded by open scrub and grasslands supporting lesser florican records, harriers, and over 230 bird species.",
                uses: "Seasonal water storage, biodiversity conservation, and groundwater recharge.",
                communities: "Hesaraghatta, Byatha, Kakolu, and Nelamangala farming villages."
            },
            waterQuality: null,
            officialIssues: [
                "Severely reduced inflows due to upstream catchment obstruction, borewell over-extraction, and eucalyptus plantations.",
                "Seasonal drying of lakebed during low-rainfall years."
            ],
            timeline: [
                { date: "1894", title: "Commissioned for Bengaluru Water Supply", desc: "Constructed across the Arkavathi River under Dewan Seshadri Iyer." },
                { date: "2021–2025", title: "Grassland & Catchment Conservation Proposals", desc: "Ecological assessments emphasized protecting feeder channels and surrounding grasslands." }
            ],
            sources: [
                { label: "BWSSB Historical Water Supply Records", url: "https://bwssb.karnataka.gov.in" }
            ]
        },
        {
            id: "cauvery-river",
            name: "Cauvery River (Karnataka Stretch)",
            altNames: "Kaveri Nadi",
            type: "River",
            country: "India",
            state: "Karnataka",
            district: "Mandya",
            taluk: "Srirangapatna",
            coordinates: [12.4244, 76.6815],
            length: "~320 km in Karnataka (805 km total)",
            catchment: "Kodagu (Talakaveri) → Mysuru → Mandya → Chamarajanagar",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-19",
            dataConfidence: "CPCB NWMP Multi-Station Monitoring",
            agencies: ["CPCB", "KSPCB", "Cauvery Neeravari Nigam Ltd (CNNL)", "BWSSB"],
            image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Karnataka's lifeline river originating at Talakaveri in Kodagu, supplying drinking water to Bengaluru, Mysuru, and Mandya while sustaining southern agricultural basins.",
            overview: {
                history: "Originating in the Brahmagiri hills of Kodagu, the Cauvery has shaped Karnataka's agriculture, culture, and urban water supply for centuries.",
                importance: "Supplies over 1,450+ MLD of drinking water to Bengaluru via the TK Halli pumping system and irrigates hundreds of thousands of hectares.",
                ecology: "Supports the Ranganathittu Bird Sanctuary, smooth-coated otters, mahseer fish, and riverine gallery forests.",
                uses: "Municipal drinking water, agricultural irrigation, hydropower (Shivanasamudra), and riverine biodiversity.",
                communities: "Kushalnagar, Mysuru, Srirangapatna, Mandya, Malavalli, and Kollegal."
            },
            waterQuality: {
                station: "Station-Specific: KSPCB Monitoring at Srirangapatna Downstream (Note: Upstream Kodagu stretches show cleaner Class A/B profiles)",
                samplingDate: "2026-09-20",
                source: "CPCB National Water Quality Monitoring Programme (NWMP) / KSPCB",
                standardUsed: "CPCB Class B (Outdoor Bathing) & Class C (Drinking Water Source after Conventional Treatment)",
                parameters: [
                    { name: "pH", value: 7.9, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Measured at Srirangapatna monitoring station; within normal riverine limits." },
                    { name: "Dissolved Oxygen (DO)", value: 6.8, unit: "mg/L", standard: "≥ 5.0 mg/L (Class B)", status: "Healthy", explain: "Flowing river turbulence maintains strong oxygen levels." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 3.2, unit: "mg/L", standard: "≤ 3.0 mg/L (Class B)", status: "Near Standard", explain: "Slightly elevated near urban towns due to local municipal drains; upstream stations remain < 2 mg/L." }
                ]
            },
            officialIssues: [
                "Localized sewage discharge from growing towns along riverbanks (Kushalnagar, Srirangapatna, Kollegal).",
                "Agricultural fertilizer runoff during peak irrigation releases.",
                "Sand mining pressure in vulnerable riverbed stretches."
            ],
            timeline: [
                { date: "2018–2023", title: "CPCB Polluted River Stretch Action Plan", desc: "KSPCB and urban local bodies initiated town-level STP upgrades along the Ranganathittu–Satyagala stretch." },
                { date: "2024–2026", title: "Cauvery Stage V & Riverfront Sanitation", desc: "Expanded drinking water infrastructure and municipal sewage interception projects." }
            ],
            sources: [
                { label: "CPCB National Water Quality Monitoring Programme", url: "https://cpcb.nic.in" },
                { label: "KSPCB River Basin Bulletins", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "vrishabhavathi-river",
            name: "Vrishabhavathi River",
            altNames: "Vrishabhavathi Valley",
            type: "River",
            country: "India",
            state: "Karnataka",
            district: "Bengaluru Urban",
            taluk: "Bengaluru South",
            coordinates: [12.9285, 77.5180],
            length: "~55 km (to Byramangala)",
            catchment: "West & South Bengaluru → Arkavathi Confluence",
            condition: "Critical",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-16",
            dataConfidence: "Official KSPCB / CPCB Monitoring",
            agencies: ["BWSSB", "KSPCB", "BBMP", "Minor Irrigation Department"],
            image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Tributary of the Arkavathi flowing through western Bengaluru; heavily impacted by urban sewage and industrial effluents, currently targeted for valley-scale STP upgrades.",
            overview: {
                history: "Originating near Basavanagudi (Bugle Rock), the Vrishabhavathi was historically a clean perennial stream feeding Byramangala Reservoir and the Arkavathi River.",
                importance: "Drains nearly half of western and southern Bengaluru's watershed.",
                ecology: "Severely degraded ecological corridor with potential for recovery as upstream STPs achieve full tertiary treatment.",
                uses: "Urban stormwater drainage and downstream treated-water irrigation.",
                communities: "Basavanagudi, Mysuru Road, Rajarajeshwari Nagar, Kengeri, and Bidadi."
            },
            waterQuality: {
                station: "KSPCB Monitoring Station near Kengeri / Byramangala Inflow",
                samplingDate: "2026-09-16",
                source: "KSPCB River Monitoring Data",
                standardUsed: "CPCB Class E (Irrigation & Industrial Cooling)",
                parameters: [
                    { name: "pH", value: 7.4, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Neutral pH at sampling point, though industrial pockets require continuous monitoring." },
                    { name: "Dissolved Oxygen (DO)", value: 1.2, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Below Standard", explain: "Critically low oxygen caused by high organic wastewater load." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 42.0, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Reflects high untreated sewage and effluent concentration." }
                ]
            },
            officialIssues: [
                "Untreated domestic sewage and illegal industrial effluent discharges along Peenya–Mysuru Road corridors.",
                "Solid waste and construction debris dumping along valley embankments."
            ],
            timeline: [
                { date: "2021–2024", title: "Vrishabhavathi Valley STP Augmentation", desc: "BWSSB upgraded multiple STPs (including Vrishabhavathi Valley and Kengeri plants) to reduce raw sewage flow." },
                { date: "2025–2026", title: "Industrial Effluent Crackdown & Drain Interception", desc: "KSPCB intensified zero-liquid-discharge inspections on electroplating and dyeing units." }
            ],
            sources: [
                { label: "KSPCB Polluted River Stretches Report", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "arkavathi-river",
            name: "Arkavathi River",
            altNames: "Arkavati Nadi",
            type: "River",
            country: "India",
            state: "Karnataka",
            district: "Ramanagara",
            taluk: "Kanakapura",
            coordinates: [12.5460, 77.4200],
            length: "~161 km",
            catchment: "Nandi Hills → Hesaraghatta → TG Halli → Kanakapura → Cauvery",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-10-02",
            dataConfidence: "Official Basin & TG Halli Rejuvenation Records",
            agencies: ["BWSSB", "Minor Irrigation Department", "KSPCB", "Water Resources Department"],
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Major tributary of the Cauvery rising in Nandi Hills and flowing past Hesaraghatta, Thippagondanahalli (TG Halli), and Kanakapura before joining the Cauvery at Sangama.",
            overview: {
                history: "Historically Bengaluru's primary drinking water lifeline via Hesaraghatta and TG Halli reservoirs before rapid urbanization altered its upper catchment.",
                importance: "Supports agriculture across Chikkaballapur, Bengaluru Rural, and Ramanagara districts before meeting the Cauvery at Mekedatu/Sangama.",
                ecology: "Upper reaches suffer seasonal drying, while lower rocky gorges near Kanakapura sustain rich riparian wildlife.",
                uses: "Drinking water supply (rejuvenated TG Halli), irrigation, and groundwater recharge.",
                communities: "Doddaballapur, Nelamangala, Magadi, Ramanagara, and Kanakapura."
            },
            waterQuality: {
                station: "KSPCB Station at Kanakapura (Downstream of Vrishabhavathi Confluence)",
                samplingDate: "2026-09-09",
                source: "KSPCB River Quality Bulletin",
                standardUsed: "CPCB Class C Surface Water Criteria",
                parameters: [
                    { name: "pH", value: 7.8, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Within acceptable riverine pH limits." },
                    { name: "Dissolved Oxygen (DO)", value: 5.4, unit: "mg/L", standard: "≥ 4.0 mg/L", status: "Within Limit", explain: "Natural rapids and rocky terrain help re-aerate the river downstream." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 6.2, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Elevated", explain: "Influenced by inflows from the Vrishabhavathi tributary." }
                ]
            },
            officialIssues: [
                "Catchment disruption and check-dam proliferation reducing base flows into TG Halli.",
                "Water quality impact below the Vrishabhavathi confluence."
            ],
            timeline: [
                { date: "2022–2024", title: "TG Halli Reservoir Rejuvenation", desc: "BWSSB completed structural repairs and diversion works to restore drinking water storage at TG Halli." }
            ],
            sources: [
                { label: "KSPCB Basin Monitoring", url: "https://kspcb.karnataka.gov.in" }
            ]
        },
        {
            id: "kabini-reservoir",
            name: "Kabini Reservoir & River",
            altNames: "Kapila River",
            type: "Reservoir",
            country: "India",
            state: "Karnataka",
            district: "Mysuru",
            taluk: "Heggadadevanakote (HD Kote)",
            coordinates: [11.9365, 76.3532],
            area: "~6,020 hectares (waterspread)",
            catchment: "Wayanad Hills → HD Kote → Nanjangud → T. Narasipura",
            condition: "Healthy",
            restorationStatus: "Completed",
            lastUpdated: "2026-10-11",
            dataConfidence: "Official CPCB / CNNL Monitoring",
            agencies: ["Cauvery Neeravari Nigam Ltd (CNNL)", "KSPCB", "Karnataka Forest Department"],
            image: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "Major perennial tributary of the Cauvery bordered by Nagarhole and Bandipur tiger reserves, renowned for its backwater wildlife congregations and vital irrigation storage.",
            overview: {
                history: "The Kabini Dam near Beechanahalli in HD Kote taluk was completed in 1974 across the Kabini River, which originates in Kerala's Wayanad district.",
                importance: "Provides crucial summer irrigation and drinking water storage for southern Karnataka and feeds the Cauvery at Tirumakudalu Narasipura.",
                ecology: "The Kabini backwaters form one of India's richest wildlife corridors, sustaining elephants, tigers, leopards, and marsh crocodiles.",
                uses: "Irrigation, drinking water supply, hydropower, and protected wildlife habitat.",
                communities: "HD Kote, Sargur, Nanjangud, and T. Narasipura."
            },
            waterQuality: {
                station: "KSPCB Kabini Monitoring Point (Nanjangud / Upstream)",
                samplingDate: "2026-09-17",
                source: "KSPCB / CPCB NWMP Data",
                standardUsed: "CPCB Class B / C",
                parameters: [
                    { name: "pH", value: 7.6, unit: "pH units", standard: "6.5 – 8.5", status: "Within Limit", explain: "Clean forest-catchment pH profile." },
                    { name: "Dissolved Oxygen (DO)", value: 7.1, unit: "mg/L", standard: "≥ 5.0 mg/L", status: "Healthy", explain: "High oxygen levels supporting sensitive riverine species." },
                    { name: "Biochemical Oxygen Demand (BOD)", value: 2.1, unit: "mg/L", standard: "≤ 3.0 mg/L", status: "Healthy", explain: "Meets CPCB Class B standards for clean surface water." }
                ]
            },
            officialIssues: [
                "Localized municipal and industrial discharge concerns further downstream near Nanjangud town."
            ],
            timeline: [
                { date: "1974", title: "Kabini Dam Commissioned", desc: "Storage reservoir completed in HD Kote taluk." },
                { date: "2023–2026", title: "Downstream Nanjangud Sewerage Improvements", desc: "Action plans targeting zero untreated town sewage into the Kapila stretch." }
            ],
            sources: [
                { label: "CPCB National Water Monitoring Programme", url: "https://cpcb.nic.in" }
            ]
        },
        {
            id: "vembanad-lake",
            name: "Vembanad Wetland System",
            altNames: "Vembanad Kayal (Ramsar Site)",
            type: "Wetland",
            country: "India",
            state: "Kerala",
            district: "Alappuzha",
            taluk: "Kuttanad",
            coordinates: [9.5937, 76.4165],
            area: "~151,250 hectares (Ramsar Wetland Complex)",
            catchment: "Pamba, Achankovil, Manimala & Meenachil Rivers",
            condition: "Moderate",
            restorationStatus: "Ongoing",
            lastUpdated: "2026-09-28",
            dataConfidence: "Ramsar / Kerala SPCB Records",
            agencies: ["Kerala State Wetland Authority", "KSPCB (Kerala)", "CWRDM"],
            image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
            shortDesc: "India's longest lake and a designated Ramsar Wetland of International Importance, vital for flood regulation, clam fisheries, and coastal biodiversity.",
            overview: {
                history: "A historic estuarine lagoon system supporting Kuttanad's below-sea-level paddy farming and backwater navigation.",
                importance: "Designated as a Ramsar Site in 2002; acts as a critical monsoon flood sink for central Kerala.",
                ecology: "Sustains mangrove patches, migratory waterfowl, black clam beds, and estuarine fish nurseries.",
                uses: "Fisheries, agriculture, inland water transport, and flood control.",
                communities: "Kumarakom, Muhamma, Vaikom, Alappuzha, and Kochi."
            },
            waterQuality: null,
            officialIssues: [
                "Plastic accumulation, agricultural pesticide runoff, and shrinkage of open backwater area."
            ],
            timeline: [
                { date: "2002", title: "Ramsar Wetland Designation", desc: "Recognized internationally for ecological and hydrological value." },
                { date: "2024–2026", title: "Vembanad Rejuvenation & Plastic Removal Drives", desc: "District-led dredging and community plastic-free backwater initiatives." }
            ],
            sources: [
                { label: "Ramsar Sites Information Service", url: "https://rsis.ramsar.org" }
            ]
        }
    ],

    restorationProjects: [
        {
            id: "proj-bellandur-varthur",
            title: "Bellandur & Varthur Integrated Lake Rejuvenation",
            waterBodyId: "bellandur-lake",
            waterBodyName: "Bellandur & Varthur Lakes",
            location: "Bengaluru East, Karnataka",
            agency: "Bangalore Development Authority (BDA) & BWSSB",
            status: "Ongoing",
            lastUpdated: "2026-10-18",
            funding: "Public state & municipal capital allocation (phased civil + STP contracts)",
            areaRestored: "541 hectares combined lakebed & wetland zones",
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
            summary: "Large-scale de-watering, legacy silt removal, diversion channel construction, and upstream Sewage Treatment Plant expansion across the KC Valley.",
            workCompleted: [
                "De-watering and removal of millions of cubic meters of nutrient-rich silt from Bellandur and Varthur beds.",
                "Construction of peripheral diversion drains to isolate dry-weather sewage from rainwater basins.",
                "Commissioning of upstream STPs in the Koramangala–Challaghatta valley."
            ],
            expectedResults: "Restore flood-holding capacity, eliminate toxic foaming, raise Dissolved Oxygen above 4 mg/L, and re-establish wetland bird habitats.",
            timeline: [
                { date: "2020", event: "DPR approved and de-watering commenced at Bellandur." },
                { date: "2023", event: "Major desilting milestones achieved; bund strengthening initiated." },
                { date: "2026", event: "Wetland inlet bays and final diversion channel connections underway." }
            ],
            sourceUrl: "https://kspcb.karnataka.gov.in"
        },
        {
            id: "proj-jakkur-wetland",
            title: "Jakkur STP + Constructed Wetland Ecological Model",
            waterBodyId: "jakkur-lake",
            waterBodyName: "Jakkur Lake",
            location: "Yelahanka, Bengaluru Urban, Karnataka",
            agency: "BWSSB, BBMP & Jalaposhan Trust",
            status: "Completed",
            lastUpdated: "2026-10-20",
            funding: "Municipal rejuvenation grant + community stewardship support",
            areaRestored: "65 hectares (including 11-acre constructed wetland)",
            image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80",
            summary: "Pioneering urban water circularity model routing secondary-treated STP water through a shallow reed-bed wetland for natural nutrient removal before entering Jakkur Lake.",
            workCompleted: [
                "Constructed multi-cell shallow wetland planted with Typha and native reeds.",
                "Created bird nesting islands and peripheral walking tracks.",
                "Established ongoing citizen-municipal co-management and livelihood fishing rights."
            ],
            expectedResults: "Sustained perennial water levels year-round, improved DO (>6 mg/L), and thriving urban biodiversity.",
            timeline: [
                { date: "2011–2014", event: "Lake desilting and constructed wetland engineering completed." },
                { date: "2015–2026", event: "Continuous ecological monitoring and community maintenance." }
            ],
            sourceUrl: "https://bbmp.gov.in"
        },
        {
            id: "proj-vrishabhavathi-stp",
            title: "Vrishabhavathi Valley Sewage Interception & STP Upgrade",
            waterBodyId: "vrishabhavathi-river",
            waterBodyName: "Vrishabhavathi River",
            location: "Bengaluru South & Ramanagara, Karnataka",
            agency: "BWSSB & Karnataka State Pollution Control Board (KSPCB)",
            status: "Ongoing",
            lastUpdated: "2026-10-16",
            funding: "State water infrastructure & AMRUT/urban sewerage allocations",
            areaRestored: "55 km river corridor & valley sub-catchments",
            image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80",
            summary: "Upgrading valley Sewage Treatment Plants to secondary/tertiary standards and plugging missing sewer links along western Bengaluru rajakaluves.",
            workCompleted: [
                "Upgraded treatment capacity at Vrishabhavathi Valley and Kengeri STPs.",
                "Installed online continuous effluent monitoring systems (OCEMS) on major industrial discharges."
            ],
            expectedResults: "Significantly reduce BOD entering the Arkavathi River at Kanakapura and improve Byramangala inflow quality.",
            timeline: [
                { date: "2022", event: "Upgraded V-Valley STP commissioned." },
                { date: "2025–2026", event: "Missing sewer network interception and industrial ZLD audits." }
            ],
            sourceUrl: "https://bwssb.karnataka.gov.in"
        },
        {
            id: "proj-hesaraghatta-catchment",
            title: "Arkavathi–Hesaraghatta Feeder Channel & Grassland Protection",
            waterBodyId: "hesaraghatta-lake",
            waterBodyName: "Hesaraghatta Lake",
            location: "Nelamangala, Bengaluru Rural, Karnataka",
            agency: "Minor Irrigation Department & Karnataka Forest Department",
            status: "Planned",
            lastUpdated: "2026-08-25",
            funding: "Proposed under state watershed conservation budget",
            areaRestored: "Upper Arkavathi feeder drains & lakebed buffer",
            image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80",
            summary: "Clearing obstructions along historical feeder streams (kaluves) and safeguarding surrounding grassland habitats from encroachment.",
            workCompleted: [
                "Hydrological survey of blocked feeder channels from Nandi Hills sub-catchment.",
                "Biodiversity baseline mapping of grassland bird species."
            ],
            expectedResults: "Improve monsoon runoff capture into Hesaraghatta while preserving dry-grassland ecology.",
            timeline: [
                { date: "2025", event: "Feeder channel mapping submitted." },
                { date: "2026", event: "Phased desilting and boundary demarcation planned." }
            ],
            sourceUrl: "https://bwssb.karnataka.gov.in"
        }
    ],

    initialReports: [
        {
            id: "AQW-2026-1042",
            waterBodyId: "bellandur-lake",
            waterBodyName: "Bellandur Lake",
            location: "Yemlur Inlet Weir, Bengaluru East",
            category: "Foam on the water",
            title: "White froth accumulation near southern outflow weir after heavy evening rain",
            description: "Noticed thick white foam forming below the weir cascade following a 40-minute downpour. Mild detergent/sewage odor present near the embankment.",
            date: "2026-11-24",
            verification: "Verified",
            status: "Forwarded to Authority",
            photo: null,
            timeline: ["Submitted (Nov 24)", "Verified by Moderator (Nov 25)", "Forwarded to BDA/KSPCB Cell (Nov 26)"]
        },
        {
            id: "AQW-2026-1039",
            waterBodyId: "vrishabhavathi-river",
            waterBodyName: "Vrishabhavathi River",
            location: "Near Kengeri Bridge, Mysuru Road",
            category: "Unusual water color",
            title: "Dark bluish-grey discharge entering storm channel",
            description: "Observed dark discolored water mixing from a side drain around 7:30 AM. Suspected unauthorized dyeing or chemical unit release.",
            date: "2026-11-21",
            verification: "Verified",
            status: "Action in Progress",
            photo: null,
            timeline: ["Submitted (Nov 21)", "Verified (Nov 22)", "KSPCB Regional Office Inspection Logged (Nov 25)"]
        },
        {
            id: "AQW-2026-1035",
            waterBodyId: "ulsoor-lake",
            waterBodyName: "Ulsoor Lake",
            location: "North-West Stormwater Inlet near Kensington Road",
            category: "Plastic waste",
            title: "Floating plastic bottles and thermocol trapped against silt boom",
            description: "Stormwater runoff washed mixed plastic packaging into the inlet corner; the floating trash boom caught most of it but needs clearance.",
            date: "2026-11-19",
            verification: "Unverified",
            status: "Pending Review",
            photo: null,
            timeline: ["Submitted (Nov 19)", "Pending Community/Moderator Review"]
        },
        {
            id: "AQW-2026-1028",
            waterBodyId: "jakkur-lake",
            waterBodyName: "Jakkur Lake",
            location: "North-East Constructed Wetland Bay",
            category: "Excessive algae",
            title: "Duckweed patch expanding near wetland outlet",
            description: "Noticeable green duckweed mat forming in the calm corner of the inlet bay; birds still active nearby.",
            date: "2026-11-12",
            verification: "Verified",
            status: "Resolved",
            photo: null,
            timeline: ["Submitted (Nov 12)", "Verified (Nov 13)", "Resolved via Routine Wetland Skimming (Nov 17)"]
        }
    ],

    articles: [
        {
            id: "art-cascading-lakes",
            category: "Ecosystems",
            readTime: "4 min read",
            title: "How Bengaluru's Cascading Lake System Works",
            summary: "Why Bengaluru has no major river running through it—and how 16th-century engineers built interconnected valley chains to harvest monsoon rain.",
            content: `
                <p>Unlike cities built beside perennial rivers, Bengaluru sits on a ridge ~900 meters above sea level. Centuries ago, rulers and local communities engineered a brilliant solution: <strong>cascading tank chains</strong> across three major valleys—Hebbal, Koramangala–Challaghatta (KC), and Vrishabhavathi.</p>
                <h4>How a Cascade Works</h4>
                <p>Lakes were built along natural terrain slopes. When an upstream lake fills during the monsoon, its excess water overflows through a stone weir (<em>kodi</em>) into a feeder canal (<em>rajakaluve</em>) that fills the next lake downstream.</p>
                <h4>Why Encroachment Breaks the Chain</h4>
                <p>When feeder canals are blocked by construction or filled with raw sewage, upstream neighborhoods flood during heavy rain while downstream lakes either dry up or receive concentrated pollution.</p>
            `
        },
        {
            id: "art-eutrophication",
            category: "Pollution",
            readTime: "5 min read",
            title: "Eutrophication & Lake Frothing Explained Simply",
            summary: "What happens inside a lake when untreated sewage and phosphates enter the water—and why waterfalls create toxic white foam.",
            content: `
                <p><strong>Eutrophication</strong> occurs when water bodies become overloaded with nutrients—especially nitrates and phosphates from domestic sewage, detergents, and fertilizers.</p>
                <h4>The Chain Reaction</h4>
                <ul>
                    <li><strong>1. Algal Overgrowth:</strong> Excess nutrients act like fertilizer, triggering dense green algal blooms and water hyacinth mats.</li>
                    <li><strong>2. Oxygen Crash:</strong> When algae die and sink, bacteria consume massive amounts of <em>Dissolved Oxygen (DO)</em> to decompose them, suffocating fish.</li>
                    <li><strong>3. Frothing:</strong> Surfactants from detergents combined with organic compounds from decaying algae churn at turbulent outlets (like Bellandur and Varthur weirs), whipping air and water into persistent foam.</li>
                </ul>
            `
        },
        {
            id: "art-constructed-wetlands",
            category: "Action",
            readTime: "4 min read",
            title: "Constructed Wetlands: Nature's Water Treatment Plants",
            summary: "How shallow reed beds at lakes like Jakkur and Madiwala naturally filter nutrients and restore urban water bodies.",
            content: `
                <p>A <strong>constructed wetland</strong> mimics natural marshes using gravel beds, shallow water zones, and native aquatic plants like <em>Typha</em> (cattails) and <em>Phragmites</em>.</p>
                <h4>How Plants Clean Water</h4>
                <p>Plant roots deliver oxygen into the root zone, fostering beneficial microbes that break down organic waste (lowering BOD) while absorbing excess nitrogen and phosphorus before water enters the main lake basin.</p>
            `
        },
        {
            id: "art-cpcb-standards",
            category: "Testing",
            readTime: "5 min read",
            title: "Understanding CPCB Water Quality Classes (A to E)",
            summary: "How Indian environmental agencies classify lakes and rivers based on pH, Dissolved Oxygen, BOD, and coliform counts.",
            content: `
                <p>The <strong>Central Pollution Control Board (CPCB)</strong> classifies surface water bodies in India by their Designated Best Use:</p>
                <ul>
                    <li><strong>Class A:</strong> Drinking water source without conventional treatment, but after disinfection (DO ≥ 6 mg/L, BOD ≤ 2 mg/L).</li>
                    <li><strong>Class B:</strong> Outdoor bathing / organized swimming (DO ≥ 5 mg/L, BOD ≤ 3 mg/L).</li>
                    <li><strong>Class C:</strong> Drinking water source after conventional treatment & disinfection (DO ≥ 4 mg/L, BOD ≤ 3 mg/L).</li>
                    <li><strong>Class D:</strong> Propagation of wildlife and fisheries (DO ≥ 4 mg/L).</li>
                    <li><strong>Class E:</strong> Irrigation, industrial cooling, and controlled waste disposal (pH 6.0–8.5).</li>
                </ul>
            `
        }
    ],

    parameterGuide: [
        { name: "pH Level", limit: "6.5 – 8.5 (CPCB / BIS)", desc: "Indicates acidity or alkalinity. Extreme values harm fish gills and mobilize toxic heavy metals from sediments." },
        { name: "Dissolved Oxygen (DO)", limit: "≥ 4.0 mg/L (Class D)", desc: "Essential oxygen gas dissolved in water. Below 3 mg/L causes fish kills and foul anaerobic odors." },
        { name: "Biochemical Oxygen Demand (BOD)", limit: "≤ 3.0 mg/L (Class B/C)", desc: "Measures organic pollution. High BOD means bacteria are rapidly consuming oxygen to digest sewage." },
        { name: "Turbidity", limit: "≤ 5 NTU (BIS Drinking)", desc: "Measures water cloudiness from suspended silt, algae, or runoff that blocks sunlight to underwater plants." },
        { name: "Total Dissolved Solids (TDS)", limit: "≤ 500 mg/L (BIS Desirable)", desc: "Total dissolved minerals and salts. Elevated TDS in urban lakes often signals sewage or industrial brine." },
        { name: "Fecal Coliform", limit: "≤ 500 MPN/100mL (Class B)", desc: "Indicator bacteria showing contamination from human or animal fecal waste." }
    ],

    mythsVsFacts: [
        {
            myth: "Clear-looking water in a lake or river is always safe to drink.",
            fact: "Dissolved chemicals, heavy metals, nitrates, and microscopic pathogens are invisible to the naked eye. Only laboratory testing confirms potability."
        },
        {
            myth: "Lake foam is simply caused by soap washed directly in the lake.",
            fact: "While household detergents contribute surfactants, persistent frothing is driven by a mix of untreated sewage, phosphates, and decaying algal proteins churned at weirs."
        },
        {
            myth: "Concretizing lake banks makes a lake cleaner and healthier.",
            fact: "Natural sloped earthen bunds and shallow wetland edges are vital for frogs, turtles, birds, and natural nutrient filtration."
        }
    ],

    quiz: [
        {
            question: "What minimum Dissolved Oxygen (DO) level does CPCB specify for Class D (Wildlife & Fisheries) surface water?",
            options: ["1.0 mg/L", "4.0 mg/L", "12.0 mg/L"],
            answer: 1,
            explanation: "CPCB Class D requires at least 4.0 mg/L of Dissolved Oxygen to sustain fish and aquatic biodiversity."
        },
        {
            question: "Why does high Biochemical Oxygen Demand (BOD) harm a lake ecosystem?",
            options: ["It freezes the water surface", "Microbes consume dissolved oxygen breaking down organic waste, suffocating fish", "It turns water into pure distilled water"],
            answer: 1,
            explanation: "High BOD indicates heavy organic pollution (such as raw sewage), which depletes oxygen as bacteria decompose it."
        },
        {
            question: "Which Bengaluru lake is widely recognized for pairing a BWSSB Sewage Treatment Plant with a constructed wetland?",
            options: ["Jakkur Lake", "Hesaraghatta Lake", "Vrishabhavathi River"],
            answer: 0,
            explanation: "Jakkur Lake uses a shallow constructed wetland planted with reeds to polish secondary-treated STP water before it enters the main basin."
        }
    ]
};