import React, { useState, useEffect, useRef } from "react";
import formbricks from "@formbricks/js";
import "./Survey.css";

function Survey() {
  const [isSurveyVisible, setIsSurveyVisible] = useState(false);
  const surveyContainerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      formbricks
        .setup({
          environmentId: "cmbeuovjc017owh0116gmg9tq",
          appUrl: "https://app.formbricks.com",
        })
        .then(() => {
          console.log("Formbricks SDK initialized successfully");
        })
        .catch((error) => {
          console.error("Formbricks setup error:", error);
        });
    }
  }, []);

  useEffect(() => {
    if (isSurveyVisible) {
      let hasFoundSurvey = false;
      const observer = new MutationObserver((mutations, observer) => {
        console.log("Mutation observed, checking for survey...");
        const surveyContainer = document.querySelector("#questionCard-0") || document.querySelector("[data-testid='questionCard-0']");
        console.log("Survey container check result:", surveyContainer);

        if (surveyContainer && !hasFoundSurvey) {
          hasFoundSurvey = true;
          observer.disconnect();

          console.log("Survey container found:", surveyContainer);

          surveyContainer.classList.add("custom-survey-card");
          console.log("Custom class 'custom-survey-card' added to survey container.");

          const brandingElement = surveyContainer.querySelector(".fb-space-y-4");
          if (brandingElement) {
            brandingElement.remove();
            console.log("Formbricks branding element removed.");
          } else {
            console.warn("Formbricks branding element not found.");
          }

          const nextButton = surveyContainer.querySelector("button.fb-bg-brand") || surveyContainer.querySelector("button");
          if (nextButton && nextButton.innerText.includes("Next")) {
            // nextButton.innerText = "Далее";
            nextButton.classList.add("custom-next-button"); 
            console.log("Next button modified to 'Далее' with custom class.");

            const buttonContainer = nextButton.closest("div.fb-flex.fb-flex-row-reverse.fb-w-full.fb-justify-between");
            if (buttonContainer) {
              buttonContainer.classList.add("custom-button-container");
              console.log("Custom class 'custom-button-container' added to button container.");
            } else {
              console.warn("Button container not found.");
            }
          } else {
            console.error("Next button not found. Check DOM structure:", surveyContainer.innerHTML);
          }

          const textarea = surveyContainer.querySelector('[name="xfjbx4ig379obzg5mpkhaonl"]');
          if (textarea) {
            textarea.classList.add("custom-textarea");
            const styles = getComputedStyle(textarea);
            console.log(styles);
          } else {
            console.error("Textarea not found.");
          }

          const closeButton = surveyContainer.querySelector("button[type='button'] svg path[d='M4 4L20 20M4 20L20 4']")?.closest("button");
          if (closeButton) {
            closeButton.addEventListener("click", () => {
              setIsSurveyVisible(false);
              console.log("Survey closed via Formbricks close button, state updated.");
            });
          } else {
            console.warn("Formbricks close button not found.");
          }
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      const timeoutId = setTimeout(() => {
        if (!hasFoundSurvey) {
          console.error("Survey not found in DOM after 10 seconds. Check Formbricks configuration or network.");
          observer.disconnect();
        }
      }, 10000); 

      return () => {
        observer.disconnect();
        clearTimeout(timeoutId);
      };
    }
  }, [isSurveyVisible]);

  
const handleShowSurvey = async () => {
  if (formbricks && typeof formbricks.track === "function") {
    try {
      setIsSurveyVisible(true);
      await formbricks.track("survey_triggered"); // <-- исправлено имя события
      console.log("Survey triggered successfully");
    } catch (error) {
      console.error("Formbricks track error:", error);
    }
  } else {
    console.error("Formbricks SDK is not ready");
  }
};

return (
  <div className="survey-wrapper">
    {!isSurveyVisible ? (
      <div className="survey-section">
        <h1>Опрос</h1>
        <button onClick={handleShowSurvey} className="survey-trigger-button">
          Take Survey
        </button>
      </div>
    ) : (
      <div className="survey-container" ref={surveyContainerRef}></div>
    )}
  </div>
);
}

export default Survey;