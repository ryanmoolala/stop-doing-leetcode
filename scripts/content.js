function start() {
    //check if theres already 2 successful submissions

    var data = localStorage.getItem('accepted_submissions')
    if (!data) {
        data = {
            date: new Date(),
            count: 0
        }
    } else {
        data = JSON.parse(data)
    }

    let todaysDate = new Date().toISOString().split('T')[0];
    let prevDate = new Date(data.date).toISOString().split('T')[0];

    if (prevDate < todaysDate) {
        data.date = todaysDate
        data.count = 0
    }

    if (data.count>2) {
        window.alert("THATS ENOUGH LEETCODE FOR TODAY, DO SOMETHING ELSE")
        window.location.href = "https://www.youtube.com";
    } 
    //To track 
    //check if submit button is pressed AND if Accepted button shows up --> increment value by 1 store inside chrome storage
    const submitBtn = document.querySelector(
        'button[data-e2e-locator="console-submit-button"]'
    );
    if (submitBtn) {
        const acceptedPops = new MutationObserver((mutations) => {
            const acceptedMessage = document.querySelector(
                'span[data-e2e-locator="submission-result"]'
            )
            if (acceptedMessage && acceptedMessage.textContent.trim() === "Accepted") {
                data.count += 1;
                localStorage.setItem('accepted_submissions', JSON.stringify(data));
                acceptedPops.disconnect()
            }
        })
        acceptedPops.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
        });
    }
     
}

start()