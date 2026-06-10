const loanAmount =
document.getElementById("loanAmount");

const interestRate =
document.getElementById("interestRate");

const loanTenure =
document.getElementById("loanTenure");

const monthlyEMI =
document.getElementById("monthlyEMI");

const totalInterest =
document.getElementById("totalInterest");

const totalPayment =
document.getElementById("totalPayment");

const principalAmount =
document.getElementById("principalAmount");

const interestAmount =
document.getElementById("interestAmount");

const summaryEMI =
document.getElementById("summaryEMI");

const themeBtn =
document.getElementById("themeBtn");

let emiChart = null;

// Calculate EMI

function calculateEMI() {

    const P =
        parseFloat(
            loanAmount.value
        );

    const annualRate =
        parseFloat(
            interestRate.value
        );

    const years =
        parseFloat(
            loanTenure.value
        );

    if (
        !P ||
        !annualRate ||
        !years
    ) {

        showToast(
            "Fill All Fields"
        );

        return;
    }

    const r =
        annualRate / 12 / 100;

    const n =
        years * 12;

    const emi =
        (
            P *
            r *
            Math.pow(
                1 + r,
                n
            )
        ) /
        (
            Math.pow(
                1 + r,
                n
            ) - 1
        );

    const totalPay =
        emi * n;

    const totalInt =
        totalPay - P;

    monthlyEMI.textContent =
        "₹ " +
        emi.toFixed(2);

    totalInterest.textContent =
        "₹ " +
        totalInt.toFixed(2);

    totalPayment.textContent =
        "₹ " +
        totalPay.toFixed(2);

    principalAmount.textContent =
        "₹ " +
        P.toLocaleString();

    interestAmount.textContent =
        "₹ " +
        totalInt.toFixed(2);

    summaryEMI.textContent =
        "₹ " +
        emi.toFixed(2);

    createChart(
        P,
        totalInt
    );

    showToast(
        "EMI Calculated"
    );
}

// Chart

function createChart(
    principal,
    interest
) {

    const ctx =
        document
        .getElementById(
            "emiChart"
        );

    if (
        emiChart
    ) {

        emiChart.destroy();
    }

    emiChart =
        new Chart(
            ctx,
            {
                type: "pie",

                data: {

                    labels: [
                        "Principal",
                        "Interest"
                    ],

                    datasets: [
                        {
                            data: [
                                principal,
                                interest
                            ],

                            backgroundColor: [
                                "#3b82f6",
                                "#22c55e"
                            ]
                        }
                    ]
                },

                options: {

                    responsive: true,

                    plugins: {

                        legend: {

                            labels: {

                                color:
                                "#ffffff"
                            }
                        }
                    }
                }
            }
        );
}

// Download PDF

function downloadPDF() {

    window.print();

    showToast(
        "Use Save As PDF"
    );
}

// Print

function printReport() {

    window.print();
}

// Theme Toggle

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "light-mode"
        );

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeBtn.textContent =
                "🌙 Dark Mode";

        } else {

            themeBtn.textContent =
                "☀ Light Mode";
        }
    }
);

// Toast

function showToast(
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.textContent =
        message;

    toast.classList.add(
        "show"
    );

    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2000
    );
}