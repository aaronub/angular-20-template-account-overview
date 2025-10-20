export interface FsaAccount {
  name: string;
  type: string;
  balance: number;
  lastDayToFile: string;
  daysLeftToFile: number;
}

export interface Transaction {
  date: string;
  status: 'Pending' | 'Complete';
  account: string;
  description: string;
  descriptionSubtext?: string;
  category: string;
  amount: number;
}

export interface PreviousPlanYearRecord {
  year: string;
  account: string;
  electionAmount: string;
  claimsProcessed: string;
  amountForfeited: string;
  amountRollover: string;
  planDetails?: PlanDetails;
}

export interface PlanDetails {
  year: string;
  accountName: string;
  electionAmount: number;
  amountForfeited: number;
  amountRollover: number;
  availableBalance: number;
  effective: string;
  myAnnualElection: number;
  companyContributions: string;
  myContributionsToDate: number;
  estimatedPayrollDeductions: number;
  planYearBalance: number;
  claimsSubmitted: number;
  claimsPaid: number;
  claimsPending: number;
  claimsDenied: number;
}

export class MockDataService {
  getFsaAccounts(): FsaAccount[] {
    return [
      {
        name: 'Flexible Spending Account (FSA)',
        type: 'HSA',
        balance: 1750.00,
        lastDayToFile: '03/31/2026',
        daysLeftToFile: 0
      },
      {
        name: 'Dependent Care FSA',
        type: 'Dependent Care FSA',
        balance: 440.00,
        lastDayToFile: '03/31/2026',
        daysLeftToFile: 90
      },
      {
        name: 'Lifestyle FSA',
        type: 'Lifestyle FSA',
        balance: 250.00,
        lastDayToFile: '03/31/2026',
        daysLeftToFile: 90
      },
      {
        name: 'Transit FSA',
        type: 'Transit FSA',
        balance: 90.00,
        lastDayToFile: '03/31/2026',
        daysLeftToFile: 90
      }
    ];
  }

  getTransactions(): Transaction[] {
    return [
      {
        date: '01/15/2026',
        status: 'Pending',
        account: 'HSA',
        description: 'Employer Contribution',
        category: 'Contribution',
        amount: 60.00
      },
      {
        date: '01/15/2026',
        status: 'Pending',
        account: 'HSA',
        description: 'Payroll Contribution',
        category: 'Contribution',
        amount: 150.00
      },
      {
        date: '01/12/2026',
        status: 'Complete',
        account: 'HSA',
        description: 'CVS Pharmacy',
        category: 'Pharmacy',
        amount: -26.00
      },
      {
        date: '01/08/2026',
        status: 'Complete',
        account: 'Lifestyle FSA',
        description: '-',
        category: 'Distribution',
        amount: -250.00
      },
      {
        date: '01/05/2026',
        status: 'Complete',
        account: 'HSA',
        description: 'Dr. Dolittle',
        category: 'Medical',
        amount: -250.00
      },
      {
        date: '12/28/2025',
        status: 'Complete',
        account: 'Dependent Care FSA',
        description: "Little One's Daycare",
        category: 'Dependent Care',
        amount: -146.00
      },
      {
        date: '12/31/2025',
        status: 'Complete',
        account: 'HSA',
        description: 'Interest',
        category: 'Interest',
        amount: 0.06
      },
      {
        date: '12/20/2025',
        status: 'Complete',
        account: 'Transit FSA',
        description: 'CityMetro Card',
        category: 'Commuter',
        amount: -90.00
      },
      {
        date: '12/15/2025',
        status: 'Complete',
        account: 'HSA',
        description: 'Crystal Lastmane',
        descriptionSubtext: 'Claim 03458',
        category: 'Distribution',
        amount: -250.00
      },
      {
        date: '12/10/2025',
        status: 'Complete',
        account: 'HSA',
        description: 'Bright Smiles Dental',
        category: 'Dental',
        amount: -250.00
      }
    ];
  }

  getPreviousPlanYearRecords(): PreviousPlanYearRecord[] {
    return [
      {
        year: '01/01/2024 - 12/31/2024',
        account: 'LPFSA',
        electionAmount: '$1,300.00 USD',
        claimsProcessed: '$100.00',
        amountForfeited: '$0.00',
        amountRollover: 'N/A',
        planDetails: {
          year: '01/01/2024 - 12/31/2024',
          accountName: 'Limited Purpose Flexible Spending Account',
          electionAmount: 1300.00,
          amountForfeited: 0.00,
          amountRollover: 0.00,
          availableBalance: 1300.00,
          effective: '01/01/2024',
          myAnnualElection: 1300.00,
          companyContributions: '$0.00 of 0.00',
          myContributionsToDate: 1300.00,
          estimatedPayrollDeductions: 50.00,
          planYearBalance: 1300.00,
          claimsSubmitted: 100.00,
          claimsPaid: 100.00,
          claimsPending: 0.00,
          claimsDenied: 0.00
        }
      },
      {
        year: '01/01/2024 - 12/31/2024',
        account: 'LPFSA',
        electionAmount: '$150.00',
        claimsProcessed: '$150.00',
        amountForfeited: '$10.00',
        amountRollover: '$0.00',
        planDetails: {
          year: '01/01/2024 - 12/31/2024',
          accountName: 'Limited Purpose Flexible Spending Account',
          electionAmount: 150.00,
          amountForfeited: 10.00,
          amountRollover: 0.00,
          availableBalance: 0.00,
          effective: '01/01/2024',
          myAnnualElection: 150.00,
          companyContributions: '$0.00 of 0.00',
          myContributionsToDate: 150.00,
          estimatedPayrollDeductions: 5.77,
          planYearBalance: 0.00,
          claimsSubmitted: 150.00,
          claimsPaid: 150.00,
          claimsPending: 0.00,
          claimsDenied: 0.00
        }
      }
    ];
  }

  getPlanDetails(): PlanDetails {
    return {
      year: '01/01/2024 - 12/31/2014',
      accountName: 'Limited Purpose Flexible Spending Account',
      electionAmount: 1300.00,
      amountForfeited: 0.00,
      amountRollover: 0.00,
      availableBalance: 1300.00,
      effective: '01/01/2024',
      myAnnualElection: 1200.00,
      companyContributions: '$100.00 of 100.00',
      myContributionsToDate: 1200.00,
      estimatedPayrollDeductions: 23.08,
      planYearBalance: 1300.00,
      claimsSubmitted: 100.00,
      claimsPaid: 100.00,
      claimsPending: 0.00,
      claimsDenied: 100.00
    };
  }
}
