export interface TestCase {
  id: string;
  scenario: string;
  preconditions: string;
  steps: string[];
  expectedResult: string;
  actualResult: string;
  status: 'Passed' | 'Failed' | 'Blocked' | 'Not Executed';
  priority: 'High' | 'Medium' | 'Low';
}

export interface ExecutionSummary {
  total: number;
  passed: number;
  failed: number;
  blocked: number;
  notExecuted: number;
}

export const sampleTestCases: TestCase[] = [
  {
    id: 'TC-001',
    scenario: 'Verify login with valid credentials',
    preconditions: 'User account exists and is active',
    steps: [
      'Navigate to the login page',
      'Enter a registered email address',
      'Enter the correct password',
      'Click the Login button',
    ],
    expectedResult: 'User is redirected to the dashboard with a welcome message.',
    actualResult: 'User was redirected to the dashboard with a welcome message.',
    status: 'Passed',
    priority: 'High',
  },
  {
    id: 'TC-002',
    scenario: 'Verify login with an incorrect password',
    preconditions: 'User account exists and is active',
    steps: [
      'Navigate to the login page',
      'Enter a registered email address',
      'Enter an incorrect password',
      'Click the Login button',
    ],
    expectedResult: 'An error message is shown and the user stays on the login page.',
    actualResult: 'Error message displayed correctly and the user stayed on the login page.',
    status: 'Passed',
    priority: 'High',
  },
  {
    id: 'TC-003',
    scenario: 'Add a new defect with all required fields',
    preconditions: 'User is logged in with the QA role',
    steps: [
      'Open the defect management page',
      'Click Add New Defect',
      'Fill in title, severity and description',
      'Save the defect',
    ],
    expectedResult: 'A new defect is created and appears in the defect list.',
    actualResult: 'Defect was saved successfully and appeared in the list.',
    status: 'Passed',
    priority: 'Medium',
  },
  {
    id: 'TC-004',
    scenario: 'Verify employee search by partial name',
    preconditions: 'At least one employee record exists',
    steps: [
      'Open the employee management page',
      'Enter a partial name in the search field',
      'Press Enter or click Search',
    ],
    expectedResult: 'Only employees whose name contains the search text are listed.',
    actualResult: 'Search returned no results for a valid partial name.',
    status: 'Failed',
    priority: 'High',
  },
  {
    id: 'TC-005',
    scenario: 'Verify designation dropdown loads all roles',
    preconditions: 'Designations are configured in the system',
    steps: [
      'Open the designation management page',
      'Click the designation dropdown',
    ],
    expectedResult: 'All configured designations are listed.',
    actualResult: 'Depends on fix for DEF-104 (blocked by environment outage).',
    status: 'Blocked',
    priority: 'Medium',
  },
  {
    id: 'TC-006',
    scenario: 'Verify logout clears the session',
    preconditions: 'User is logged in',
    steps: ['Click the profile menu', 'Select Logout'],
    expectedResult: 'User is logged out and cannot navigate back to a protected page.',
    actualResult: 'Not yet executed in this sample run.',
    status: 'Not Executed',
    priority: 'Low',
  },
];

export const executionSummary: ExecutionSummary = {
  total: sampleTestCases.length,
  passed: sampleTestCases.filter((t) => t.status === 'Passed').length,
  failed: sampleTestCases.filter((t) => t.status === 'Failed').length,
  blocked: sampleTestCases.filter((t) => t.status === 'Blocked').length,
  notExecuted: sampleTestCases.filter((t) => t.status === 'Not Executed').length,
};

export interface BugReport {
  id: string;
  title: string;
  description: string;
  steps: string[];
  expected: string;
  actual: string;
  severity: 'Critical' | 'Major' | 'Minor' | 'Trivial';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Fixed' | 'Closed';
}

export const sampleBugs: BugReport[] = [
  {
    id: 'DEF-101',
    title: 'Employee search returns empty result for valid partial name',
    description:
      'Searching with a partial employee name returns no rows even though matching employees exist in the database.',
    steps: [
      'Log in as an admin user',
      'Go to Employee Management',
      'Type "An" in the search box and press Enter',
    ],
    expected: 'All employees whose name contains "An" are displayed.',
    actual: 'The results table shows "No records found".',
    severity: 'Major',
    priority: 'High',
    status: 'Open',
  },
  {
    id: 'DEF-102',
    title: 'Error message not shown after three failed login attempts',
    description:
      'After three consecutive failed logins, the account lockout message never appears and the user can keep retrying.',
    steps: [
      'Open the login page',
      'Submit an incorrect password three times',
    ],
    expected: 'A lockout warning appears after the third failed attempt.',
    actual: 'No warning appears; login retries are silently allowed.',
    severity: 'Major',
    priority: 'High',
    status: 'In Progress',
  },
  {
    id: 'DEF-103',
    title: 'Defect list pagination resets on sort',
    description:
      'When the user sorts the defect list, the pagination jumps back to page 1 without any indication.',
    steps: [
      'Go to Defect Management',
      'Move to page 3',
      'Click the Severity column header to sort',
    ],
    expected: 'The current page is kept while sorting the list.',
    actual: 'The list resets to page 1.',
    severity: 'Minor',
    priority: 'Low',
    status: 'Fixed',
  },
];

export interface ApiTest {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  requestBody: string;
  responseCode: number;
  responseBody: string;
  validation: string;
  passed: boolean;
}

export const apiTests: ApiTest[] = [
  {
    endpoint: '/api/v1/employees',
    method: 'GET',
    requestBody: '—',
    responseCode: 200,
    responseBody: '{ "status": "success", "data": [ ... 12 employees ] }',
    validation: 'Status code is 200 and the employee array is present.',
    passed: true,
  },
  {
    endpoint: '/api/v1/employees',
    method: 'POST',
    requestBody: '{ "name": "Test User", "role": "QA" }',
    responseCode: 201,
    responseBody: '{ "status": "success", "id": 4821 }',
    validation: 'Status code is 201 and the created id is returned.',
    passed: true,
  },
  {
    endpoint: '/api/v1/employees/9999',
    method: 'GET',
    requestBody: '—',
    responseCode: 404,
    responseBody: '{ "status": "error", "message": "Employee not found" }',
    validation: 'Unknown employee correctly returns 404 with an error body.',
    passed: true,
  },
  {
    endpoint: '/api/v1/defects',
    method: 'POST',
    requestBody: '{ "title": "" }',
    responseCode: 400,
    responseBody: '{ "status": "error", "message": "Title is required" }',
    validation: 'Empty title is rejected with a meaningful 400 message.',
    passed: true,
  },
];
