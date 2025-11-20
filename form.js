$(document).ready(function () {

    // --------------------------
    // BASIC EMPTY / NOT EMPTY CHECK
    // --------------------------
    $("input, select").on("keyup blur change", function () {
        const value = $(this).val().trim();
        const errorMsg = $("#err-" + this.id);

        if (value === "") {
            $(this).removeClass("valid").addClass("invalid");
            errorMsg.text("This field is required.");
        } else {
            $(this).removeClass("invalid").addClass("valid");
            errorMsg.text("");
        }
    });



    // --------------------------
    // AGE MATCHES BIRTHDATE
    // --------------------------
    function calcAge(birthdate) {
        let b = new Date(birthdate);
        let t = new Date();

        let age = t.getFullYear() - b.getFullYear();
        let monthCheck = 
            t.getMonth() > b.getMonth() ||
            (t.getMonth() === b.getMonth() && t.getDate() >= b.getDate());

        if (!monthCheck) age--;
        return age;
    }

    $("#birthdate, #age").on("blur change keyup", function () {
        const birth = $("#birthdate").val();
        const ageInput = $("#age").val();
        const errAge = $("#err-age");

        if (!birth || ageInput === "") return;

        if (calcAge(birth) != Number(ageInput)) {
            $("#age").removeClass("valid").addClass("invalid");
            errAge.text("Age does not match birthdate.");
        } else {
            $("#age").removeClass("invalid").addClass("valid");
            errAge.text("");
        }
    });



    // --------------------------
    // CONTACT NO. = 11 DIGITS
    // --------------------------
    $("#contact, #emergencyContact").on("keyup blur", function () {
        const val = $(this).val().replace(/\D/g, "");
        const error = $("#err-" + this.id);

        if (val.length !== 11) {
            $(this).removeClass("valid").addClass("invalid");
        } else {
            $(this).removeClass("invalid").addClass("valid");
            error.text("");
        }
    });



    // --------------------------
    // YEAR GRADUATED = 4 DIGITS
    // --------------------------
    $("#elementaryGraduated, #juniorHighschoolGraduated, #seniorHighschoolGraduated")
        .on("keyup blur", function () {
            const year = $(this).val().trim();
            const error = $("#err-" + this.id);

            if (!/^\d{4}$/.test(year)) {
                $(this).removeClass("valid").addClass("invalid");
                error.text("Enter a valid 4-digit year.");
            } else {
                $(this).removeClass("invalid").addClass("valid");
                error.text("");
            }
        });



    // --------------------------
    // SUBMIT BUTTON
    // --------------------------
    $("#submitBtn").on("click", function () {
        let isValid = true;

        $("input[required], select[required]").each(function () {
            if ($(this).val().trim() === "") {
                $(this).addClass("invalid");
                $("#err-" + this.id).text("This field is required.");
                isValid = false;
            }
        });

        if (!isValid) return;

        alert("Form submitted successfully!");
        $("#studentForm").submit();
    });



    // --------------------------
    // RESET BUTTON
    // --------------------------
    $("#resetBtn").on("click", function () {
        $("#studentForm")[0].reset();
        $("input, select").removeClass("valid invalid");
        $(".error-msg").text("");
    });
});
