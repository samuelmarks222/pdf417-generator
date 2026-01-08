import { jurisdictions } from "./jurisdictions";

// Utility functions
export const getRandomInt = (max: number) => Math.floor(Math.random() * max);
export const getRandomDigit = () => "0123456789"[Math.floor(Math.random() * 10)];
export const getRandomLetter = () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
export const getRandomLetterAndDigit = () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)];

export const getRandomNumericString = (len: number) => {
  let res = '';
  for (let i = 0; i < len; i++) res += getRandomDigit();
  return res;
};

export const getNumberOfDaysFromBeginnigOfYear = (date: string) => {
  const mdays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const mdays_leap = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  
  const day = parseInt(date.slice(2, 4));
  const month = parseInt(date.slice(0, 2));
  const year = parseInt(date.slice(-4));
  
  let total_days = day;
  for (let i = 0; i < month - 1; i++) {
    if (year % 4 === 0) {
      total_days += mdays_leap[i];
    } else {
      total_days += mdays[i];
    }
  }
  return ("00" + total_days).slice(-3);
};

const getLastDayOfMonth = (month: number, year: number) => {
  return new Date(year, month, 0).getDate();
};

// State-specific calculators
export const calculateStateData = (state: string, field: string, currentData: any) => {
  const updates: any = {};
  const issueDate = currentData.DOI || '08262021';
  const expiryDate = currentData.DOE || '01152028';
  const birthDate = currentData.DOB || '01151970';
  const lastName = currentData.LASTNAME || 'Doe';
  const firstName = currentData.FIRSTNAME || 'John';
  const docNum = currentData.NUMBER || '';

  switch (state) {
    case 'TX':
      if (field === 'NUMBER') updates.NUMBER = getRandomNumericString(8);
      if (field === 'ICN') updates.ICN = "1000" + getRandomNumericString(6);
      if (field === 'DD') {
        const year = issueDate.slice(-2);
        const month = issueDate.slice(0,2);
        const day = issueDate.slice(2,4);
        updates.DD = '006' + year[0] + '9' + year[1] + '8' + month[0] + '0' + month[1] + '5' + day[0] + '0' + day[1] + getRandomNumericString(6);
      }
      break;

    case 'CA':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + getRandomNumericString(7);
      if (field === 'ICN') {
        if (docNum.length === 8) {
          updates.ICN = issueDate.slice(-2) + getNumberOfDaysFromBeginnigOfYear(issueDate) + docNum + "0401";
        }
      }
      if (field === 'DD') {
        const suff = ["AA", "BB", "DD"][Math.floor(Math.random() * 3)];
        const fullIssueDate = issueDate.slice(0, 2) + "/" + issueDate.slice(2, 4) + "/" + issueDate.slice(-4);
        updates.DD = fullIssueDate + getRandomNumericString(5) + "/" + suff + "FD/" + expiryDate.slice(-2);
      }
      break;

    case 'MS':
      if (field === 'NUMBER') updates.NUMBER = "80" + getRandomNumericString(7);
      break;

    case 'IL':
      if (field === 'NUMBER') updates.NUMBER = lastName[0].toUpperCase() + getRandomNumericString(11);
      break;

    case 'WA':
      if (field === 'NUMBER') {
        let s = "";
        for (let i = 0; i < 8; i++) s += getRandomLetterAndDigit();
        updates.NUMBER = "WDL" + s + "B";
      }
      break;

    case 'OH':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + getRandomLetter() + getRandomNumericString(6);
      break;

    case 'AZ':
      if (field === 'NUMBER') updates.NUMBER = "D" + getRandomNumericString(8);
      break;

    case 'NC':
      if (field === 'NUMBER') updates.NUMBER = "00000" + getRandomNumericString(7);
      break;

    case 'MA':
      if (field === 'NUMBER') updates.NUMBER = "S" + getRandomNumericString(8);
      break;

    case 'NV':
      if (field === 'NUMBER') updates.NUMBER = "1" + getRandomNumericString(9);
      break;

    case 'NY':
      if (field === 'NUMBER') updates.NUMBER = "7" + getRandomNumericString(8);
      break;

    case 'ND':
      if (field === 'NUMBER') {
        const ln = (lastName + "XX").slice(0, 3).toUpperCase();
        updates.NUMBER = ln + birthDate.slice(-2) + getRandomNumericString(4);
      }
      break;

    case 'NH':
      if (field === 'NUMBER') updates.NUMBER = "NHL" + getRandomNumericString(8);
      break;

    case 'SC':
      if (field === 'NUMBER') updates.NUMBER = "10" + getRandomNumericString(7);
      break;

    case 'TN':
      if (field === 'NUMBER') updates.NUMBER = getRandomInt(2).toString() + getRandomNumericString(8);
      break;

    case 'VA':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + getRandomNumericString(8);
      break;

    case 'UT':
      if (field === 'NUMBER') updates.NUMBER = "1" + getRandomNumericString(8);
      break;

    case 'AR':
      if (field === 'NUMBER') updates.NUMBER = "9" + getRandomNumericString(8);
      break;

    case 'ID':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + getRandomLetter() + getRandomNumericString(6) + getRandomLetter();
      break;

    case 'NM':
      if (field === 'NUMBER') updates.NUMBER = "0" + getRandomNumericString(8);
      break;

    case 'MO':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + "1" + getRandomNumericString(8);
      break;

    case 'KS':
      if (field === 'NUMBER') updates.NUMBER = "K00-" + getRandomNumericString(2) + "-" + getRandomNumericString(4);
      break;

    case 'WY':
      if (field === 'NUMBER') updates.NUMBER = "11" + getRandomNumericString(7);
      break;

    case 'SD':
      if (field === 'NUMBER') updates.NUMBER = "01" + getRandomNumericString(6);
      break;

    case 'HI':
      if (field === 'NUMBER') updates.NUMBER = "H00" + getRandomNumericString(6);
      break;

    case 'DE':
      if (field === 'NUMBER') updates.NUMBER = getRandomNumericString(7);
      if (field === 'ICN') updates.ICN = "0110" + getRandomNumericString(12);
      if (field === 'DD') updates.DD = "L" + issueDate.slice(-4) + issueDate.slice(0,2) + issueDate.slice(2,4) + getRandomNumericString(6) + "C";
      break;

    case 'FL':
      if (field === 'NUMBER') updates.NUMBER = getRandomLetter() + getRandomNumericString(12);
      if (field === 'ICN') updates.ICN = "0100" + getRandomNumericString(12);
      if (field === 'DD') updates.DD = getRandomLetter() + getRandomNumericString(2) + issueDate.slice(-2) + issueDate.slice(0, 2) + issueDate.slice(2, 4) + getRandomNumericString(4);
      break;

    case 'GA':
      if (field === 'NUMBER') updates.NUMBER = "0" + getRandomNumericString(8);
      if (field === 'ICN') updates.ICN = "1000" + getRandomNumericString(7);
      if (field === 'DD') updates.DD = getRandomNumericString(11) + "00" + getRandomNumericString(5);
      break;

    default:
      if (field === 'NUMBER') updates.NUMBER = getRandomNumericString(8);
      if (field === 'ICN') updates.ICN = getRandomNumericString(12);
      if (field === 'DD') updates.DD = getRandomNumericString(16);
  }

  return updates;
};

export const calculateDates = (type: string, currentData: any) => {
  const updates: any = {};
  const state = currentData.STATE;
  const dob = currentData.DOB || '01151970';
  const doi = currentData.DOI || '08262021';
  const now = new Date();
  
  if (type === 'DOB') {
    const year = 1970 + Math.floor(Math.random() * 30);
    const month = ("0" + (1 + Math.floor(Math.random() * 12))).slice(-2);
    const day = ("0" + (1 + Math.floor(Math.random() * 28))).slice(-2);
    updates.DOB = month + day + year;
  }
  
  if (type === 'DOI') {
    const year = now.getFullYear() - Math.floor(Math.random() * 3);
    const month = ("0" + (1 + Math.floor(Math.random() * 12))).slice(-2);
    const day = ("0" + (1 + Math.floor(Math.random() * 28))).slice(-2);
    updates.DOI = month + day + year;
  }

  if (type === 'DOE') {
    const issueYear = parseInt(doi.slice(-4));
    const dobMonthDay = dob.slice(0, 4);
    
    let years = 8;
    let birthdayBased = true;

    if (state === 'CA') years = 5;
    if (state === 'IL') years = 4;
    if (state === 'MD') { years = 8; birthdayBased = false; }
    if (state === 'UT') { years = 8; birthdayBased = false; }
    if (state === 'AL') { years = 4; birthdayBased = false; }
    if (state === 'AZ') {
      const dobYear = parseInt(dob.slice(-4));
      updates.DOE = dobMonthDay + (dobYear + 65);
      return updates;
    }
    if (state === 'OK') {
      const month = parseInt(doi.slice(0, 2));
      const year = issueYear + 8;
      const lastDay = getLastDayOfMonth(month, year);
      updates.DOE = doi.slice(0, 2) + ("0" + lastDay).slice(-2) + year;
      return updates;
    }

    if (birthdayBased) {
      updates.DOE = dobMonthDay + (issueYear + years);
    } else {
      updates.DOE = doi.slice(0, 4) + (issueYear + years);
    }
  }

  return updates;
};
