function CalculateDL(lastname, middlename, firstname, dob, state) {
    valid = true; // true until we learn otherwise
    var lastName = lastname.toLowerCase();
    var firstName = firstname.toLowerCase();
    var middleName = middlename.toLowerCase();
    var month = dob.slice(0,2);
    var day = dob.slice(2,4);

    console.log(lastName)
    console.log(firstName)
    console.log(middleName)
    console.log(month)
    console.log(day)
    console.log()
    console.log()

    var lastCode = amerSoundex(lastName, true);
    if (lastCode == "") {
      lastCode = "0000"; // so that initial display of license doesn't look strange
    }

    var firstCode = "000";
    var middleCode = "000";
    var dobCode = "000";

    // MARYLAND, MICHIGAN, MINNESOTA

    if (state == "MD" || state == "MI" || state == "MN") {

      var fullyCoded = "";
      var firstUnused = "";

      // encode first and middle name

      for (var i=firstMiddleName_MD_MI_MN.length-1; i>=0; i--) { // start from end to get longest match
        var target = firstMiddleName_MD_MI_MN[i][0].toLowerCase();
        if (target.length > firstName.length) {
          continue;
        }
        if (firstName.substr(0, target.length) == target) {
          firstCode = String(firstMiddleName_MD_MI_MN[i][1]);
          fullyCoded = (firstName == target);
          if (!fullyCoded) {
            firstUnused = firstName.charAt(target.length);
          }
          break;
        }
      }
      while (firstCode.length < 3) {
        firstCode = "0" + firstCode;
      }

      if (middleName != "") {
        for (var i=firstMiddleName_MD_MI_MN.length-1; i>=0; i--) { // start from end to get longest match
          var target = firstMiddleName_MD_MI_MN[i][0].toLowerCase();
          if (target.length > middleName.length) {
            continue;
          }
          if (middleName.substr(0, target.length) == target) {
            middleCode = String(firstMiddleName_MD_MI_MN[i][1]);
            break;
          }
        }
      } else { // middle name is blank
        if (fullyCoded) {
          middleCode = "000";
        } else {
          for (var i=0; i<middleName_MD_MI_MN.length; i++) {
            if (middleName_MD_MI_MN[i][0] == firstUnused) {
              middleCode = String(middleName_MD_MI_MN[i][1]);
              break;
            }
          }
        }
      }
      while (middleCode.length < 3) {
        middleCode = "0" + middleCode;
      }

      // encode date of birth

      if (month != "00") { // don't encode dob if no month is specified
        var dob = month + day;
        for (var i=0; i<dob_MD_MI_MN.length; i++) {
          if (dob_MD_MI_MN[i][0] == dob) {
            dobCode = String(dob_MD_MI_MN[i][1]);
            break;
          }
        }
      }
      while (dobCode.length < 3) {
        dobCode = "0" + dobCode;
      }

      //document.getElementById('license').innerHTML = lastCode + "-" + firstCode + "-" + middleCode + "-" + dobCode;
      if (state == "MI") {
        return lastCode[0] + " " + lastCode.slice(-3) + " " + firstCode + " " + middleCode + " " + dobCode;
      } else if (state == "MD") {
        return lastCode[0] + "-" + lastCode.slice(-3) + "-" + firstCode + "-" + middleCode + "-" + dobCode;
      } else if (state == "MN") {
        return lastCode + firstCode + middleCode + dobCode;
      }


    // FLORIDA, ILLINOIS, WISCONSIN

    } else if (state == "FL" || state == "IL" || state == "WI") {

      // encode first and middle name

      if (firstName.length == 0) {
        firstCode = 0;
      } else {
        var found = false;
        for (var i=0; i<firstName_FL_IL_WI.length; i++) {
          if (firstName_FL_IL_WI[i][0].toLowerCase() == firstName) {
            firstCode = firstName_FL_IL_WI[i][1];
             found = true;
            break;
          }
        }
        if (!found) { // exact name was not found, go by the initial
          var firstInitial = firstName.charAt(0).toLowerCase();
          for (var i=0; i<firstInitial_FL_IL_WI.length; i++) {
            if (firstInitial_FL_IL_WI[i][0].toLowerCase() == firstInitial) {
              firstCode = firstInitial_FL_IL_WI[i][1];
              break;
            }
          }
        }
      }
      if (middleName.length == 0) {
        middleCode = "";
      } else {
        var middleInitial = middleName.charAt(0).toLowerCase();
        for (var i=0; i<middleInitial_FL_IL_WI.length; i++) {
          if (middleInitial_FL_IL_WI[i][0].toLowerCase() == middleInitial) {
            middleCode = middleInitial_FL_IL_WI[i][1];
            break;
          }
        }
      }
      firstCode = String(firstCode - (-middleCode));
      while (firstCode.length < 3) {
        firstCode = "0" + firstCode;
      }

      // encode year

      var yearCode = dob.slice(-2);
      console.log(yearCode)
      
      // encode dob and gender

      var multiplier = 0;
      var genderCode = 0;
      if (state == "FL" || state == "WI") {
        multiplier = 40;
        if (document.getElementById("inputSex") == "F") {
          genderCode = 500;
        }
      } else if (state == "IL") {
        multiplier = 31;
        if (document.getElementById("inputSex") == "F") {
          genderCode = 600;
        }
      }
      var dobCode = String((month-1)*multiplier - (-day) - (-genderCode));
      while (dobCode.length < 3) {
        dobCode = "0" + dobCode;
      }

      // format the license

      if (state == "FL") {
        document.getElementById('license').innerHTML =
          lastCode + "-" + firstCode + "-" + yearCode + "-" + dobCode + "-?";
      } else if (state == "IL") {
        document.getElementById('license').innerHTML =
          lastCode + "-" + firstCode + yearCode.charAt(0) + "-" + yearCode.charAt(1) + dobCode;
      } else if (state == "WI") {
          return lastCode + "-" + firstCode + yearCode.charAt(0) + "-" + yearCode.charAt(1) + dobCode + "-00";
      }

      // WASHINGTON

    } else if (state == "WA") {

      // encode name

      lastCode = lastName.toUpperCase();
      while (lastCode.length < 5) {
        lastCode += "*";
      }
      lastCode = lastCode.substr(0, 5);

      if (firstName == "") {
        firstCode = "*";
      } else {
        firstCode = firstName.charAt(0).toUpperCase();
      }

      if (middleName == "") {
        middleCode = "*";
      } else {
        middleCode = middleName.charAt(0).toUpperCase();
      }

      // encode dob
      
      var year = dob.slice(-4);
      console.log(year)
      year = year.substr(year.length - 2); // gets the last two digits of the year
      var yearCode = 100 - year;
      yearCode = "0" + yearCode; // so that it is at least two characters long
      yearCode = yearCode.substr(yearCode.length - 2); // so that year 00 doesn't give 100

      var monthCode1 = monthArray1_WA[Number(month)];
      var monthCode2 = monthArray2_WA[Number(month)];

      var dayCode = dayArray_WA[Number(day)];

      var license1 =
        lastCode + firstCode + middleCode + yearCode + monthCode1 + dayCode;
      var license2 =
        lastCode + firstCode + middleCode + yearCode + monthCode2 + dayCode;
      
      // compute checksum

      var checksum1 = 0;
      var checksum2 = 0;
      for (var i=0; i<license1.length; i++) { // both license1 and license2 are the same length
        if (i%2 == 1) {
          checksum1 = checksum1 - ChecksumDigit_WA(license1.charAt(i));              
          checksum2 = checksum2 - ChecksumDigit_WA(license2.charAt(i));              
        } else {
          checksum1 = checksum1 - (-ChecksumDigit_WA(license1.charAt(i)));              
          checksum2 = checksum2 - (-ChecksumDigit_WA(license2.charAt(i)));              
        }
      }
      checksum1 = checksum1 % 10;
      checksum2 = checksum2 % 10;

      license1 = license1.substr(0, 9) + checksum1 + license1.substr(9);
      license2 = license2.substr(0, 9) + checksum2 + license2.substr(9);

      document.getElementById('license').innerHTML = license1;
      document.getElementById('license2').innerHTML = license2;

    // NEW HAMPSHIRE

    } else if (state == "NH") {

      if (lastName == "") {
        lastCode = "00";
      } else if (lastName.length == 1) {
        lastCode = lastName.charAt(0) + "0";
      } else {
        lastCode = lastName.charAt(0) + lastName.charAt(lastName.length - 1);
      }
      if (firstName == "") {
        firstCode = "0";
      } else {
        firstCode = firstName.charAt(0);
      }
      var monthCode = month;
      var yearCode = dob.slice(-4);
      console.log(yearCode)
      yearCode = yearCode.substr(yearCode.length - 2);
      var dayCode = day;

      document.getElementById('license').innerHTML = monthCode + lastCode + firstCode + yearCode + dayCode + "?";

    // NEW JERSEY

    } else if (state == "NJ") {

      if (lastName == "") {
        lastCode = "?????";
      } else {
        lastCode = lastName.charAt(0).toUpperCase() + "????";
      }

      if (firstName.length == 0) {
        firstCode = "???";
      } else {
        var found = false;
        for (var i=0; i<firstName_NJ.length; i++) {
          if (firstName_NJ[i][0].toLowerCase() == firstName) {
            firstCode = firstName_NJ[i][1];
            found = true;
            break;
          }
        }
        if (!found) { // exact name was not found
          firstCode = "???";
        }
      }

      var middleInitial = "";
      if (middleName != "") {
        middleInitial = middleName.charAt(0).toUpperCase();
      }
      var middleInitialCode = "";
      for (var i=0; i<middleInitial_NJ.length; i++) {
        if (middleInitial_NJ[i][0] == middleInitial) {
          middleInitialCode = middleInitial_NJ[i][1];
          break;
        }
      }
      var monthCode = month;
      if (document.getElementById("inputSex") == "F") {
        monthCode = String(50 + Number(monthCode));
      }
      var yearCode = dob.slice(-2);
      var eyeColor = document.getElementById("inputEyeColorCode").value;
      console.log("EYE COLOR:")
      console.log(eyeColor)
      var eyeColorCode = "??";
      for (var i=0; i<eyeColor_NJ.length; i++) {
        if (eyeColor_NJ_ANSI[i][0] == eyeColor) {
          eyeColorCode = eyeColor_NJ_ANSI[i][1];
          break;
        }
      }

      console.log("eyeColorCode",eyeColorCode)
      console.log("yearCode",yearCode)
      console.log("monthCode",monthCode)
      console.log("middleInitialCode",middleInitialCode)
      console.log("firstCode",firstCode)
      
      return lastCode + " " + firstCode + middleInitialCode + " " + monthCode + yearCode + eyeColorCode;

    } else {
      alert("invalid state 2");
    }
}



// provide alternate entry point so that dm.js and soundex.js can be called the same way
function getSoundex(input, strictRules) {
    return amerSoundex(input, strictRules);
  }
  
  function amerSoundex(input, strictRules) {
    var result = "";
    var lastcode = "";
    var first = true;
    for (var i=0; i<input.length; i++) {
      var ch = input.charAt(i).toLowerCase();
      if (ch < 'a' || ch > 'z') {
        continue;
      }
      switch (ch) {
        case 'b':
        case 'f':
        case 'p':
        case 'v':
          if (lastcode != "1") {
            result += "1";
            lastcode = "1";
          }
          break;
        case 'c':
        case 'g':
        case 'j':
        case 'k':
        case 'q':
        case 's':
        case 'x':
        case 'z':
          if (lastcode != "2") {
            result += "2";
            lastcode = "2";
          }
          break;
        case 'd':
        case 't':
          if (lastcode != "3") {
            result += "3";
            lastcode = "3";
          }
          break;
        case 'l':
          if (lastcode != "4") {
            result += "4";
            lastcode = "4";
          }
          break;
        case 'm':
        case 'n':
          if (lastcode != "5") {
            result += "5";
            lastcode = "5";
          }
          break;
        case 'r':
          if (lastcode != "6") {
            result += "6";
            lastcode = "6";
          }
          break;
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
        case 'y':
          lastcode = "";
          break;
        case 'w':
        case 'h':
          if (!strictRules) {
            lastcode = "";
          }
          break;
      }
      if (first) {
        result = input.charAt(i).toUpperCase();
        first = false;
      }
      if (result.length >= 4) {
        break;
      }
    }
    if (result.length == 1) {
      result += "000";
    } else if (result.length == 2) {
      result += "00";
    } else if (result.length == 3) {
      result += "0";
    }
    return result;
  }
  