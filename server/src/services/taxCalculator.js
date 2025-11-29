function normalizeToAnnual(grossSalary, frequency){
    if(!grossSalary || grossSalary <=0){
        return 0;
    }

    switch (frequency){
        case "monthly":
            return grossSalary*12;
        case "weakly":
            return grossSalary*52;
        case "annual":
        default:
            return grossSalary;
    }

} 

function calculateScenario(){
    const {
        grossSalary,
        frequency = "annual",
        taxYear = "2025-2026",
        taxCode = "1257L",
        employmentType = "employed",
        pensionPercent = 0,
        studentLoanPlan = "none",
        label = "My Scenario",
    } =inputs;

    const grossAnnual = normalizeToAnnual(Number(grossSalary),frequency);

    const pensionAnnual = grossAnnual*(Number(pensionPercent)/100);

    const taxableBase = Math.max(grossAnnual - pensionAnnual,0);

    const incomeTaxAnnual = taxableBase*0.2;

    const niAnnual = taxableBase*0.1;

    let studentLoanAnnual = 0;
    if (studentLoanPlan!== "none"){
        const fakeThreshold = 20000;
        const aboveThreshold = Math.max(taxableBase-fakeThreshold,0);
        studentLoanAnnual = aboveThreshold*0.09;
    }

    const totalDeductionsAnnual =incomeTaxAnnual+ niAnnual + pensionAnnual+ studentLoanAnnual;

    const netAnnual = Math.max(grossAnnual-totalDeductionsAnnual,0);

    const grossMonthly = grossAnnual/12;
    const grossWeekly = grossAnnual/52;

    const incomeTaxMonthly = incomeTaxAnnual / 12;
    const incomeTaxWeekly = incomeTaxAnnual / 52;

    const niMonthly = niAnnual / 12;
    const niWeekly = niAnnual / 52;

    const pensionMonthly = pensionAnnual / 12;
    const pensionWeekly = pensionAnnual / 52;

    const studentLoanMonthly = studentLoanAnnual / 12;
    const studentLoanWeekly = studentLoanAnnual / 52;

    const netMonthly = netAnnual / 12;
    const netWeekly = netAnnual / 52;

    const takeHomePercent = grossAnnual? (netAnnual/grossAnnual)*100 : 0;

    const effectiveTaxRatePercent = grossAnnual? (incomeTaxAnnual/grossAnnual)*100 : 0;

    const taxBands = [
        {
            band: "Flat 20% tax (placeholder)",
            rate: 20,
            amount: taxableBase,
        },
    ];

    const deductionsPie = [
        {label: "Income Tax", value: Math.round(incomeTaxAnnual)},
        { label: "National Insurance", value: Math.round(niAnnual) },
        { label: "Pension", value: Math.round(pensionAnnual) },
        { label: "Student Loan", value: Math.round(studentLoanAnnual) },
        { label: "Net Take-Home", value: Math.round(netAnnual) },
    ];

    const grossVsNetBar = [
        {label: "Gross Annual", value: Math.round(grossAnnual)},
        {label: "Net Annual", value: Math.round(netAnnual)},
    ];

    const insights =[];
    insights.push(`You keep about ${takeHomePercent.toFixed(1)}% of your gross annual salary as take-home pay.`);
    insights.push(`Your effective income tax rate is about ${effectiveTaxRatePercent.toFixed(
      1
    )}%.`);

    const maxDeduction = Math.max(
        incomeTaxAnnual,
        niAnnual,
        pensionAnnual,
        studentLoanAnnual

    );
    if (maxDeduction === incomeTaxAnnual) {
    insights.push("Most of your deductions are from Income Tax.");
    } else if (maxDeduction === niAnnual) {
    insights.push("Most of your deductions are from National Insurance.");
    } else if (maxDeduction === pensionAnnual) {
    insights.push("Most of your deductions are from Pension contributions.");
    } else if (maxDeduction === studentLoanAnnual) {
    insights.push("Most of your deductions are from Student Loan repayments.");
    }

    const results ={
        grossAnnual,
        grossMonthly,
        grossWeekly,

        incomeTaxAnnual,
        incomeTaxMonthly,
        incomeTaxWeekly,

        niAnnual,
        niMonthly,
        niWeekly,

        pensionAnnual,
    pensionMonthly,
    pensionWeekly,

    studentLoanAnnual,
    studentLoanMonthly,
    studentLoanWeekly,

    netAnnual,
    netMonthly,
    netWeekly,

    effectiveTaxRatePercent,
    takeHomePercent,

    taxBands,
    charts: {
      deductionsPie,
      grossVsNetBar,
    },
    insights,

    };

    const scenario = {
        label,
        inputs:{
            grossSalary,
            frequency,
            taxYear,
            taxCode,
            employmentType,
            pensionPercent,
            studentLoanPlan,
        },
        results,
        meta:{
            taxYearLabel: `UK tax year ${taxYear}`,
            createdAt: new Date().toISOString(),
        },
    };

    return scenario;
}

module.exports ={
    calculateScenario,
};