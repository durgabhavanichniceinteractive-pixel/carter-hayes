/* ==========================================================================
   Carter & Hayes Law Group — Fictional Content Data
   All content is strictly fictional for demonstration purposes.
   ========================================================================== */

window.CH_DATA = {
  firm: {
    name: 'Carter & Hayes Law Group',
    shortName: 'Carter & Hayes',
    monogram: 'CH',
    specialty: 'Criminal Defense',
    city: 'Austin, Texas',
    phone: '(512) 555-0147',
    phoneHref: 'tel:+15125550147',
    email: 'info@carterhayes.example.com',
    address: '100 Sample Avenue, Suite 200, Austin, TX 78701',
    hours: 'Mon-Fri, 9 AM - 6 PM',
    disclaimer: 'Past results do not guarantee a similar outcome.'
  },

  practices: {
    dwi: {
      slug: 'dwi',
      tag: 'Defense Practice',
      title: 'DWI Defense',
      shortDesc: 'Challenging traffic stops, field sobriety tests, breathalyzer calibration, and blood draw warrants across Central Texas.',
      image: 'assets/images/hero-skyline.jpg',
      overview: 'A DWI arrest in Texas carries immediate consequences for both your driving privileges and your permanent record. Our defense team examines every minute of the stop—from the officer’s stated basis for pulling you over to dashcam footage, field sobriety test administration, and lab chain-of-custody records.',
      keyPoints: [
        'Administrative License Revocation (ALR) hearing representation within the 15-day deadline',
        'Scrutiny of SFST protocols and roadway lighting or surface conditions',
        'Independent review of breath-test maintenance logs and blood warrant affidavits',
        'Strategic defense for first-time, repeat, felony, and refusal DWI allegations'
      ],
      faqs: [
        { q: 'How long do I have to request an ALR hearing?', a: 'In Texas, you generally have 15 days from the date of your DWI arrest notice to request a hearing to contest a license suspension.' },
        { q: 'Can a DWI charge be reduced or dismissed?', a: 'Every case depends on the evidence, constitutional compliance of the stop, and lab reliability. Past results do not guarantee a similar outcome.' }
      ]
    },
    drug: {
      slug: 'drug',
      tag: 'Defense Practice',
      title: 'Drug Crimes',
      shortDesc: 'Protecting Fourth Amendment rights against unlawful searches, possession charges, and felony controlled substance allegations.',
      image: 'assets/images/courtroom.jpg',
      overview: 'Drug charges in Texas range from Class B misdemeanors to serious first-degree felonies with steep sentencing ranges. We frequently challenge unlawful traffic extensions, defective search warrants, lack of affirmative links in shared vehicles, and lab testing errors.',
      keyPoints: [
        'Motions to suppress evidence obtained through illegal searches or seizures',
        'Defense against possession, possession with intent to deliver, and manufacturing allegations',
        'Evaluation of diversion, deferred adjudication, and expunction eligibility',
        'Challenging confidential informant reliability and lab weight measurements'
      ],
      faqs: [
        { q: 'What if the substance was found in a shared car or home?', a: 'Prosecutors must establish “affirmative links” proving you knowingly possessed the substance. Mere presence is often insufficient.' }
      ]
    },
    assault: {
      slug: 'assault',
      tag: 'Defense Practice',
      title: 'Assault',
      shortDesc: 'Trial-ready defense for misdemeanor assault, aggravated assault, and family violence allegations.',
      image: 'assets/images/office-conference.jpg',
      overview: 'Assault allegations frequently arise from high-stress misunderstandings or incomplete one-sided reports. We act immediately to preserve surveillance footage, gather witness statements, assert Texas self-defense laws when warranted, and protect your reputation and livelihood.',
      keyPoints: [
        'Self-defense and defense-of-others investigation and presentation',
        'Preservation of 911 recordings, body-camera video, and third-party witnesses',
        'Defense of misdemeanor assault, aggravated assault, and family violence enhancements',
        'Guidance on protective orders and bond condition modifications'
      ],
      faqs: [
        { q: 'What happens if the other person wants to drop the charges?', a: 'In Texas, only the prosecutor can dismiss a criminal charge. An experienced defense attorney helps present the full factual context safely.' }
      ]
    },
    theft: {
      slug: 'theft',
      tag: 'Defense Practice',
      title: 'Theft',
      shortDesc: 'Defending against shoplifting, felony theft, embezzlement, fraud, and property crime charges.',
      image: 'assets/images/office-conference.jpg',
      overview: 'A theft conviction can severely impact employment, professional licensing, and housing background checks for years. We challenge intent, valuation claims, mistaken identity, and accounting discrepancies while seeking resolutions that protect your future.',
      keyPoints: [
        'Misdemeanor shoplifting and retail theft defense',
        'Felony theft valuation challenges and audit review',
        'White-collar fraud, credit card abuse, and embezzlement defense',
        'Pursuit of pretrial diversion and record-sealing pathways where eligible'
      ],
      faqs: [
        { q: 'How is the level of a theft charge determined in Texas?', a: 'Texas generally classifies theft charges based on the alleged value of the property involved, ranging from Class C misdemeanors to first-degree felonies.' }
      ]
    },
    probation: {
      slug: 'probation',
      tag: 'Defense Practice',
      title: 'Probation',
      shortDesc: 'Representing clients in probation violations, motions to revoke, and early termination petitions.',
      image: 'assets/images/courtroom.jpg',
      overview: 'Facing a Motion to Revoke Probation or Motion to Adjudicate Guilt puts your freedom at immediate risk. Our attorneys advocate for reinstatement, modified terms, alternative sanctions, and early termination when clients demonstrate positive progress.',
      keyPoints: [
        'Defense against technical and new-offense probation violation allegations',
        'Negotiation for continued supervision instead of incarceration',
        'Petitions for early termination of community supervision',
        'Bond advocacy when a probation warrant has been issued'
      ],
      faqs: [
        { q: 'Can probation be ended early in Texas?', a: 'In many cases, after completing a portion of the supervision term with full compliance, a judge may consider early termination.' }
      ]
    }
  },

  attorneys: {
    'michael-carter': {
      id: 'michael-carter',
      name: 'Michael Carter',
      role: 'Founding Attorney',
      image: 'assets/images/attorney-carter.jpg',
      experience: '18+ Years',
      education: 'J.D., Sample University School of Law | B.A., Texas State Sample College',
      focus: 'Felony Defense, DWI Trials, Motions to Suppress',
      summary: 'Michael Carter founded Carter & Hayes Law Group to bring meticulous preparation and calm courtroom leadership to individuals facing criminal charges across Central Texas.',
      bio: [
        'With more than 18 years dedicated exclusively to criminal defense, Michael Carter has built a reputation for relentless evidence review and clear, candid client communication. Before founding the firm, he represented clients in hundreds of contested hearings and jury trials across Travis and Williamson counties.',
        'Michael believes the strongest defense begins the day a client calls—preserving video footage, interviewing witnesses early, and holding the state strictly to its constitutional burden at every stage.'
      ]
    },
    'sarah-hayes': {
      id: 'sarah-hayes',
      name: 'Sarah Hayes',
      role: 'Partner',
      image: 'assets/images/attorney-hayes.jpg',
      experience: '12+ Years',
      education: 'J.D., Capitol Sample Law School | B.S., Austin Sample University',
      focus: 'Drug Crimes, Assault & Family Violence, Negotiation Strategy',
      summary: 'Sarah Hayes leads complex felony investigations and pretrial negotiation strategy, combining analytical rigor with steady advocacy inside and outside the courtroom.',
      bio: [
        'As Partner at Carter & Hayes Law Group, Sarah focuses on drug offenses, assault allegations, and high-stakes felony investigations. Her methodical approach to discovery frequently uncovers procedural flaws, constitutional violations, and key mitigating facts.',
        'Clients value Sarah’s responsiveness and ability to translate complex Texas criminal procedure into clear, actionable decisions.'
      ]
    },
    'david-brooks': {
      id: 'david-brooks',
      name: 'David Brooks',
      role: 'Associate',
      image: 'assets/images/attorney-brooks.jpg',
      experience: '7+ Years',
      education: 'J.D., Lone Star Sample School of Law | B.A., Central Texas Sample University',
      focus: 'DWI Defense, Theft, Probation Violations & Expunctions',
      summary: 'David Brooks brings sharp legal research, energetic courtroom advocacy, and dedicated attention to misdemeanor, theft, DWI, and probation matters.',
      bio: [
        'David Brooks represents individuals across Travis, Hays, and Bastrop counties facing DWI, theft, misdemeanor assault, and probation revocation proceedings. He prepares every ALR hearing and pretrial motion with the same discipline reserved for major jury trials.',
        'Beyond the courtroom, David guides eligible clients through record-sealing and expunction petitions so a single mistake does not define their future.'
      ]
    }
  },

  blogPosts: {
    'what-to-do-after-austin-dwi-arrest': {
      slug: 'what-to-do-after-austin-dwi-arrest',
      category: 'DWI Defense',
      date: 'November 18, 2026',
      readTime: '5 min read',
      title: 'What to Do in the First 48 Hours After a DWI Arrest in Austin',
      excerpt: 'Key steps to protect your driving privileges, preserve critical evidence, and avoid common mistakes following a Travis County DWI arrest.',
      body: [
        'The hours immediately following a DWI arrest can feel overwhelming, yet the choices you make during this window can directly shape your defense. Start by writing down everything you remember about the traffic stop, including the officer’s questions, road conditions, lighting, and any medical issues that could affect balance tests.',
        'Second, pay close attention to the 15-day deadline for requesting an Administrative License Revocation (ALR) hearing. Missing this deadline typically results in an automatic driver’s license suspension.',
        'Finally, avoid discussing your case on social media or with anyone outside your legal counsel. Preserving dashcam video, body-camera footage, and witness details promptly gives your defense attorney the strongest possible foundation.'
      ]
    },
    'understanding-fourth-amendment-traffic-stops': {
      slug: 'understanding-fourth-amendment-traffic-stops',
      category: 'Constitutional Rights',
      date: 'October 29, 2026',
      readTime: '6 min read',
      title: 'Understanding Your Rights During a Texas Traffic Stop',
      excerpt: 'How reasonable suspicion, probable cause, and unlawful vehicle searches can affect criminal charges in Central Texas courts.',
      body: [
        'Under both the U.S. Constitution and the Texas Constitution, law enforcement must have reasonable suspicion to initiate a traffic stop and probable cause—or valid consent—to conduct a vehicle search.',
        'Many drug and weapon prosecutions hinge on whether an officer unlawfully prolonged a routine traffic stop without independent reasonable suspicion. When a court determines that a search violated the Fourth Amendment, resulting evidence may be suppressed.',
        'Always remain polite, provide your driver’s license and proof of insurance, and clearly state if you choose to exercise your right to remain silent or decline a discretionary search.'
      ]
    },
    'probation-violations-what-to-expect': {
      slug: 'probation-violations-what-to-expect',
      category: 'Probation',
      date: 'October 10, 2026',
      readTime: '4 min read',
      title: 'Facing a Probation Violation? What to Expect at a Revocation Hearing',
      excerpt: 'Understanding the difference between technical violations, motions to revoke, and how a defense lawyer advocates for continued supervision.',
      body: [
        'When a probation officer alleges a violation—whether a missed appointment, failed test, or new arrest—the prosecutor may file a Motion to Revoke Probation or Motion to Adjudicate Guilt.',
        'Unlike a standard criminal trial, a revocation hearing is decided by a judge under a lower burden of proof. That makes proactive documentation—proof of employment, treatment compliance, counseling records, and witness support—especially important.',
        'Acting quickly before a warrant escalates allows your defense team to seek bond conditions, negotiate alternatives, and fight to preserve your freedom.'
      ]
    }
  }
};
