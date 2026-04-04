import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';
import type { QuoteSession } from '@/types/quote';
import { formatCurrency as formatCurrencyBase } from '@/lib/utils';

const formatCurrency = (amount: number) => formatCurrencyBase(amount).replace(/₹/g, 'Rs. ');

export function generateQuotePDF(session: QuoteSession): jsPDF {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  
  const primaryBlue = '#1F4E79';
  const secondaryBlue = '#2E75B6';
  
  // Helper to add footer to every page
  const addFooter = (doc: jsPDF, pageNumber: number, totalPages: number) => {
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text('InsureWise', 20, pageHeight - 15);
    doc.text(`Page ${pageNumber} of ${totalPages}`, pageWidth - 40, pageHeight - 15);
  };

  const totalPages = 6;

  // ────────────────────────────────────────────────────────────────
  // PAGE 1: COVER
  // ────────────────────────────────────────────────────────────────
  
  // Banner
  doc.setFillColor(primaryBlue);
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('InsureWise', 20, 25);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Smart Coverage for Every Life', 20, 32);

  // Title
  doc.setTextColor(primaryBlue);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('HEALTH INSURANCE QUOTE', pageWidth / 2, 80, { align: 'center' });

  // Quote Metadata
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.setFont('helvetica', 'normal');
  doc.text(`Quote ID: ${session.id}`, pageWidth / 2, 95, { align: 'center' });
  
  const generatedDate = new Date(session.createdAt);
  const validUntil = new Date(session.expiresAt);
  const genStr = session.createdAt && !isNaN(generatedDate.getTime()) ? format(generatedDate, 'PPP') : 'N/A';
  const valStr = session.expiresAt && !isNaN(validUntil.getTime()) ? format(validUntil, 'PPP') : 'N/A';

  doc.text(`Generated On: ${genStr}`, pageWidth / 2, 102, { align: 'center' });
  doc.text(`Valid Until: ${valStr}`, pageWidth / 2, 109, { align: 'center' });

  // Divider
  doc.setDrawColor(primaryBlue);
  doc.setLineWidth(1);
  doc.line(40, 120, pageWidth - 40, 120);

  // Policyholder Box
  doc.setFillColor(240, 245, 250); // Light blue #E8F4FD
  doc.rect(40, 135, pageWidth - 80, 50, 'F');
  
  doc.setTextColor(primaryBlue);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Prepared For:', 45, 145);
  
  doc.setTextColor(0);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  if (session.policyHolder) {
    doc.text(`Name: ${session.policyHolder.name}`, 45, 155);
    doc.text(`Email: ${session.policyHolder.email}`, 45, 162);
    doc.text(`Phone: ${session.policyHolder.phone}`, 45, 169);
    doc.text(`Location: ${session.policyHolder.city}, ${session.policyHolder.state}`, 45, 176);
  }

  // Selected Plan Highlight
  if (session.selectedPlan && session.quoteBreakdown) {
    doc.setFillColor(primaryBlue);
    doc.rect(40, 200, pageWidth - 80, 30, 'F');
    
    doc.setTextColor(255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`Selected Plan: ${session.selectedPlan.name}`, 45, 212);
    
    doc.setFontSize(18);
    doc.text(`Annual Premium: ${formatCurrency(session.quoteBreakdown.totalAnnualPremium)}*`, 45, 222);
  }

  doc.setTextColor(150);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.text('This is a computer-generated quote document.', pageWidth / 2, 260, { align: 'center' });

  addFooter(doc, 1, totalPages);

  // ────────────────────────────────────────────────────────────────
  // PAGE 2: AI COVERAGE ANALYSIS
  // ────────────────────────────────────────────────────────────────
  doc.addPage();
  
  doc.setFillColor(primaryBlue);
  doc.rect(0, 20, pageWidth, 15, 'F');
  doc.setTextColor(255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('1. AI-POWERED COVERAGE ANALYSIS', 20, 30);
  
  if (session.aiRecommendation) {
    const ai = session.aiRecommendation;
    
    doc.setTextColor(0);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Assessed Risk Level: ${ai.riskLevel.toUpperCase()}`, 20, 50);
    doc.text(`Confidence Score: ${ai.confidenceScore}%`, pageWidth - 20, 50, { align: 'right' });
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    
    // Reasoning
    const reasoningLines = doc.splitTextToSize(ai.reasoning, pageWidth - 40);
    doc.text(reasoningLines, 20, 65);
    
    let currentY = 65 + (reasoningLines.length * 6);
    
    // Risk Factors autoTable
    if (ai.riskFactors.length > 0) {
      currentY += 10;
      doc.setFont('helvetica', 'bold');
      doc.text('Identified Risk Factors:', 20, currentY);
      
      autoTable(doc, {
        startY: currentY + 5,
        head: [['Risk Factor', 'Impact', 'Description']],
        body: ai.riskFactors.map(r => [r.factor, r.impact.toUpperCase(), r.description]),
        theme: 'striped',
        headStyles: { fillColor: primaryBlue },
        margin: { left: 20, right: 20 },
      });
      currentY = (doc as any).lastAutoTable.finalY + 15;
    }
    
    // Coverage gaps
    if (ai.coverageGaps.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.text('Potential Coverage Gaps:', 20, currentY);
      doc.setFont('helvetica', 'normal');
      ai.coverageGaps.forEach((gap, i) => {
        currentY += 7;
        const line = doc.splitTextToSize(`• ${gap}`, pageWidth - 40);
        doc.text(line, 20, currentY);
        currentY += (line.length - 1) * 6;
      });
      currentY += 10;
    }

    // Suggestions
    if (ai.suggestions.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.text('AI Suggestions:', 20, currentY);
      doc.setFont('helvetica', 'normal');
      ai.suggestions.forEach((sug, i) => {
        currentY += 7;
        const line = doc.splitTextToSize(`${i + 1}. ${sug}`, pageWidth - 40);
        doc.text(line, 20, currentY);
        currentY += (line.length - 1) * 6;
      });
    }
  } else {
    doc.setTextColor(0);
    doc.text('No AI Analysis available for this quote.', 20, 50);
  }

  addFooter(doc, 2, totalPages);

  // ────────────────────────────────────────────────────────────────
  // PAGE 3: PREMIUM BREAKDOWN
  // ────────────────────────────────────────────────────────────────
  doc.addPage();
  
  doc.setFillColor(primaryBlue);
  doc.rect(0, 20, pageWidth, 15, 'F');
  doc.setTextColor(255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('2. PREMIUM CALCULATION BREAKDOWN', 20, 30);

  if (session.quoteBreakdown) {
    const qb = session.quoteBreakdown;
    
    const tableData: any[][] = [];
    tableData.push(['Base Annual Premium', formatCurrency(qb.basePremium)]);
    
    qb.loadings.forEach(ld => {
      tableData.push([`+ ${ld.name} (${ld.percentage}%)`, formatCurrency(ld.amount)]);
    });

    tableData.push(['Subtotal (Before Discounts)', formatCurrency(qb.subtotalBeforeDiscount)]);

    qb.discounts.forEach(ds => {
      tableData.push([`- ${ds.name} (${ds.percentage}%)`, `-${formatCurrency(ds.amount)}`]);
    });

    tableData.push(['Subtotal (After Discounts)', formatCurrency(qb.subtotalAfterDiscount)]);
    tableData.push([`Goods & Services Tax (GST ${qb.gstPercentage}%)`, formatCurrency(qb.gstAmount)]);
    
    autoTable(doc, {
      startY: 40,
      body: tableData,
      theme: 'plain',
      styles: { fontSize: 11, cellPadding: 4 },
      columnStyles: { 1: { halign: 'right', fontStyle: 'bold' } },
      margin: { left: 20, right: 20 },
      didParseCell: function (data) {
        const rowData = data.row.raw as string[];
        if (rowData[0].startsWith('Subtotal') || rowData[0].startsWith('Base')) {
          data.cell.styles.fontStyle = 'bold';
        }
        if (rowData[0].startsWith('- ')) {
          data.cell.styles.textColor = [5, 150, 105]; // Green
        }
      }
    });

    let qbY = (doc as any).lastAutoTable.finalY + 10;
    
    // Total Highlights
    doc.setFillColor(primaryBlue);
    doc.rect(20, qbY, pageWidth - 40, 15, 'F');
    doc.setTextColor(255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('TOTAL ANNUAL PREMIUM:', 25, qbY + 10);
    doc.text(formatCurrency(qb.totalAnnualPremium), pageWidth - 25, qbY + 10, { align: 'right' });

    qbY += 30;

    doc.setTextColor(0);
    doc.text('Flexible Payment Options', 20, qbY);
    
    autoTable(doc, {
      startY: qbY + 5,
      head: [['Annual Payment', 'Quarterly Payment', 'Monthly Payment']],
      body: [[
        formatCurrency(qb.totalAnnualPremium), 
        formatCurrency(qb.quarterlyPremium), 
        formatCurrency(qb.monthlyPremium)
      ]],
      theme: 'grid',
      headStyles: { fillColor: secondaryBlue, halign: 'center' },
      bodyStyles: { halign: 'center', fontStyle: 'bold', fontSize: 12 },
      margin: { left: 20, right: 20 },
    });

  }

  addFooter(doc, 3, totalPages);

  // ────────────────────────────────────────────────────────────────
  // PAGE 4: PLAN COVERAGE DETAILS
  // ────────────────────────────────────────────────────────────────
  doc.addPage();
  
  doc.setFillColor(primaryBlue);
  doc.rect(0, 20, pageWidth, 15, 'F');
  doc.setTextColor(255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('3. PLAN COVERAGE DETAILS', 20, 30);

  if (session.selectedPlan) {
    const plan = session.selectedPlan;

    doc.setTextColor(0);
    doc.setFontSize(12);
    doc.text(`Base Limits for ${plan.name} Plan`, 20, 50);

    const limitsData = [
      ['Sum Insured', formatCurrency(plan.sumInsured)],
      ['Room Rent Limit', plan.roomRentLimit],
      ['Cashless Limit', plan.cashlessLimit],
      ['Co-pay Percentage', plan.copayPercentage > 0 ? `${plan.copayPercentage}%` : 'No Co-pay'],
      ['Network Hospitals', `${plan.networkHospitals.toLocaleString()}+`],
    ];

    autoTable(doc, {
      startY: 55,
      body: limitsData,
      theme: 'grid',
      columnStyles: { 0: { fontStyle: 'bold', fillColor: [240, 245, 250] } },
      margin: { left: 20, right: 20 },
    });

    let currentY = (doc as any).lastAutoTable.finalY + 15;

    doc.text('Key Features', 20, currentY);
    
    autoTable(doc, {
      startY: currentY + 5,
      head: [['Feature', 'Included', 'Description']],
      body: plan.features.map(f => [f.name, f.included ? 'Yes' : 'No', f.description]),
      theme: 'striped',
      headStyles: { fillColor: primaryBlue },
      margin: { left: 20, right: 20 },
    });

    currentY = (doc as any).lastAutoTable.finalY + 15;

    if (currentY > pageHeight - 50) {
      doc.addPage();
      currentY = 30;
      addFooter(doc, 4, totalPages); // Need to manually manage count via counter if we overflow dynamically, but assuming it fits with strict plan data
    }

    doc.text('Core Exclusions', 20, currentY);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    plan.exclusions.forEach((excl, i) => {
      currentY += 6;
      const line = doc.splitTextToSize(`• ${excl}`, pageWidth - 40);
      doc.text(line, 20, currentY);
      currentY += (line.length - 1) * 6;
    });

    currentY += 10;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Waiting Periods', 20, currentY);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    plan.waitingPeriods.forEach((wp, i) => {
      currentY += 6;
      doc.text(`• ${wp}`, 20, currentY);
    });

  }

  addFooter(doc, 4, totalPages);

  // ────────────────────────────────────────────────────────────────
  // PAGE 5: POLICYHOLDER INFORMATION
  // ────────────────────────────────────────────────────────────────
  doc.addPage();
  
  doc.setFillColor(primaryBlue);
  doc.rect(0, 20, pageWidth, 15, 'F');
  doc.setTextColor(255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('4. POLICYHOLDER INFORMATION', 20, 30);

  if (session.policyHolder) {
    const ph = session.policyHolder;

    doc.setTextColor(0);
    doc.setFontSize(12);
    doc.text('Personal Details', 20, 50);

    autoTable(doc, {
      startY: 55,
      body: [
        ['Full Name', ph.name, 'Email Address', ph.email],
        ['Age / Gender', `${ph.age} / ${ph.gender.toUpperCase()}`, 'Phone Number', ph.phone],
        ['Location', `${ph.city}, ${ph.state}`, 'Occupation', ph.occupation],
        ['Annual Income', ph.annualIncome, 'Height / Weight', `${ph.heightCm} cm / ${ph.weightKg} kg`],
      ],
      theme: 'grid',
      columnStyles: { 0: { fontStyle: 'bold', fillColor: [240, 245, 250] }, 2: { fontStyle: 'bold', fillColor: [240, 245, 250] } },
      margin: { left: 20, right: 20 },
    });

    let currentY = (doc as any).lastAutoTable.finalY + 15;

    doc.text('Health Underwriting Data', 20, currentY);
    autoTable(doc, {
      startY: currentY + 5,
      body: [
        ['Computed BMI', ph.bmi],
        ['Smoking Status', ph.smokingStatus.toUpperCase()],
        ['Alcohol Consumption', ph.alcoholConsumption.toUpperCase()],
        ['Pre-existing Conditions', (ph.preExistingConditions || []).join(', ').toUpperCase() || 'NONE'],
      ],
      theme: 'grid',
      columnStyles: { 0: { fontStyle: 'bold', fillColor: [240, 245, 250] } },
      margin: { left: 20, right: 20 },
    });

    currentY = (doc as any).lastAutoTable.finalY + 15;

    if (session.insuranceType === 'family' && session.familyMembers.length > 0) {
      doc.text('Family Members Configured', 20, currentY);
      autoTable(doc, {
        startY: currentY + 5,
        head: [['Relation', 'Age', 'Gender', 'Smoker', 'Conditions']],
        body: session.familyMembers.map(fm => [
          fm.relation, 
          fm.age.toString(), 
          fm.gender.toUpperCase(), 
          fm.smokingStatus, 
          (fm.preExistingConditions || []).join(', ') || 'None'
        ]),
        theme: 'striped',
        margin: { left: 20, right: 20 },
      });
      currentY = (doc as any).lastAutoTable.finalY + 15;
    }

    if (session.insuranceType === 'student' && session.studentDetails) {
      const st = session.studentDetails;
      doc.text('Student Policy Extension Details', 20, currentY);
      autoTable(doc, {
        startY: currentY + 5,
        body: [
          ['Institution', st.institutionName, 'Type', st.institutionType],
          ['Study Bound', st.studyType, 'Country/City', `${st.countryOfStudy || 'N/A'} - ${st.cityOfStudy || 'N/A'}`],
          ['Course Length', `${st.courseDuration} Years`, 'Course Degree', st.courseType],
          ['Lab Hazards', st.labActivities ? 'Yes' : 'No', 'Sports Hazards', st.sportsActivities ? 'Yes' : 'No'],
        ],
        theme: 'grid',
        columnStyles: { 0: { fontStyle: 'bold', fillColor: [240, 245, 250] }, 2: { fontStyle: 'bold', fillColor: [240, 245, 250] } },
        margin: { left: 20, right: 20 },
      });
    }
  }

  addFooter(doc, 5, totalPages);

  // ────────────────────────────────────────────────────────────────
  // PAGE 6: TERMS & DISCLAIMER
  // ────────────────────────────────────────────────────────────────
  doc.addPage();
  
  doc.setFillColor(primaryBlue);
  doc.rect(0, 20, pageWidth, 15, 'F');
  doc.setTextColor(255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('5. TERMS & CONDITIONS', 20, 30);

  doc.setTextColor(0);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  const disclaimers = [
    "1. VALIDITY: This quote is strictly valid for a period of 30 days from the date of generation. Premium rates and features may be subject to revision upon expiry.",
    "2. MEDICAL UNDERWRITING: The premiums calculated herein are provisional and heavily dependent upon successful medical underwriting and truthfulness of the declared Pre-existing Conditions. Any falsification voids contract eligibility.",
    "3. NOT A BINDING CONTRACT: This document constitutes an estimation of cost algorithms produced by the InsureWise AI Engine. It does not act as a binding certificate of insurance.",
    "4. TAXES: Statutory taxes (GST) have been included at current Government of India rates (18%). Changes in statutory tax legislation prior to final issuance will affect the net payable amount.",
    "5. COOLING-OFF PERIOD: A 15-day free-look period applies upon payment and policy binding, during which the purchaser may cancel the policy if the core terms and conditions are disagreeable.",
  ];

  let ty = 50;
  disclaimers.forEach(line => {
    const splits = doc.splitTextToSize(line, pageWidth - 40);
    doc.text(splits, 20, ty);
    ty += splits.length * 6 + 4;
  });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(primaryBlue);
  doc.text('Premium strictly subject to final medical underwriting.', pageWidth / 2, ty + 20, { align: 'center' });

  // Signature block
  doc.setDrawColor(primaryBlue);
  doc.line(pageWidth - 80, ty + 60, pageWidth - 20, ty + 60);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(0);
  doc.text('Authorized by InsureWise AI Platform', pageWidth - 50, ty + 66, { align: 'center' });
  
  // Stamp mock
  doc.setDrawColor(secondaryBlue);
  doc.circle(pageWidth - 70, ty + 45, 12, 'S');
  doc.setFontSize(8);
  doc.setTextColor(secondaryBlue);
  doc.text('VERIFIED', pageWidth - 70, ty + 44, { align: 'center' });
  doc.text('SYSTEM', pageWidth - 70, ty + 48, { align: 'center' });

  addFooter(doc, 6, totalPages);

  return doc;
}
