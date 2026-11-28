(() => {
  "use strict";

  const reportUrl = "https://aapidata.com/data/state-of-aanhpis-report-2026/";
  const post45Url = "https://data.post45.org/posts/asian-american-literature/";
  const post45Image = "https://data.post45.org/posts/asian-american-literature/grid.png";
  const locNewspapersUrl = "https://www.loc.gov/item/sn83016710/";

  const projects = {
    aanhpi: {
      title: "2026 State of AANHPIs Report",
      affiliation: "AAPI Data",
      description:
        "Pulled data from the Census, American Community Survey, and IPUMS, and used Flourish to visualize and verify data. Led the literature review work and drafted nine independent literature reviews using grey literature synthesis, Boolean searches, and annotated bibliographies.",
      links: [{ label: "Read the 2026 State of AANHPIs Report", href: reportUrl }]
    },
    immigration: {
      title: "AAPIs’ Views of Trump’s Immigration Policy",
      affiliation: "UC Berkeley Ethnic Studies",
      description:
        "Examined Asian Americans attitudes toward Trump’s immigration policies & effects on 2024 presidential voting behavior. Conducted four interviews and coded responses to examine identity differences; identified gaps in research on immigration attitudes towards AAPI civic participation.",
      links: [{ label: "Read the final paper (PDF)", href: "files/aapi-immigration-policy.pdf" }]
    },
    sanDiego: {
      title: "The Pivot in Voting Amongst San Diego Asian Americans in 2022: Analyzing the Importance of Local Elections",
      affiliation: "San Diego Democratic Party",
      description:
        "Used VoteBuilder data covering 200,000 Asian Americans in San Diego to compare turnout in the 2020 presidential election and the 2022 midterms. Found turnout declines similar to national patterns and proposed local campaign strategies to increase political participation.",
      links: [{ label: "Read the research report (PDF)", href: "files/san-diego-democratic-party-research.pdf" }]
    },
    canon: {
      title: "The Canon of Asian American Literature",
      affiliation: "Professor Long Le-Khac",
      description:
        "Collected undergraduate and graduate education data for 1700+ authors, compared educational backgrounds to identify patterns in institutional prestige. Pulled IPEDS and Census data on Asian American representation at 75 universities from 1980 to 2022, visualized comparisons, managed citations in Zotero.",
      links: [{ label: "Explore the Post45 literary canon dataset", href: post45Url }]
    },
    affirmativeAction: {
      title: "Are AAPIs Harmed by Affirmative Action? The Legal Impact of Students for Fair Admissions v. Harvard",
      affiliation: "UC Berkeley AAADS",
      description:
        "Authored a legal brief examining the impact of SFFA v. Harvard on AAPI access to higher education. Analyzed how admissions data raises questions under Title VI of the Civil Rights Act, obscuring educational inequities for Southeast Asian and NHPI communities.",
      links: [{ label: "Read the legal brief (PDF)", href: "files/affirmative-action-legal-brief.pdf" }]
    },
    candidate: {
      title: "Candidate Affiliations and Electoral Behavior",
      affiliation: "San Diego State University",
      description:
        "I coded 3,000 candidates’ Vote Smart biographies under Professor Stephen Goggin to examine the relationship between candidates’ organizational affiliations and electoral outcomes. Contributed to dataset used in the published study, highlighting underrepresentation of marginalized communities in office.",
      links: [
        {
          label: "Read the Card-Carrying Members on the Ballot: Group Affiliations and Their Electoral Implications",
          href: "https://journals.sagepub.com/doi/10.1177/1532673X251325473"
        }
      ]
    },
    socialStrain: {
      title: "Differing Effects of Social Strain & Support on Gendered Racial Microaggressions",
      affiliation: "Michele Wong",
      description:
        "Drafting a literature review for postdoctoral researcher Michele Wong on how social support and strain shape Asian American women’s experiences of gendered racial microaggressions in STEM workplaces. Found that family support had less impact than workplace support, while family strain worsened workplace strain and burnout.",
      links: [{ label: "Read the literature review (PDF)", href: "files/social-support-strain-and-microaggressions.pdf" }]
    },
    civilRightsFirm: {
      title: "Legal Assistant",
      affiliation: "California Civil Rights Law Group",
      description:
        "Litigation for workplace retaliation, sexual harassment, & racial discrimination from employers. More to come.",
      links: [
        {
          label: "Firm’s prior case overview",
          href: "https://www.civilrightsca.com/key-verdicts/diaz-v-tesla-race-harassment/"
        }
      ]
    },
    amicus: {
      title: "Sexual Harassment Defamation Amicus Brief",
      affiliation: "Berkeley Center of Comparative Equality & Antidiscrimination Law",
      description:
        "Submitted an amicus brief to the European Court of Human Rights on defamation litigation against individuals reporting workplace sexual harassment in Georgia. Worked with legal scholars to conduct comparative legal research on U.S. federal and California defamation standards.",
      links: [
        {
          label: "Berkeley Law coverage of the amicus brief",
          href: "https://www.law.berkeley.edu/article/david-oppenheimer-students-european-court-of-human-rights-georgia-defamation/"
        }
      ]
    },
    diversityPrinciple: {
      title: "The Diversity Principle Postscript",
      affiliation: "Professor David Oppenheimer",
      description:
        "Conducted investigative research for Professor David Oppenheimer’s book postscript examining the Trump administration’s dismantling of DEI initiatives. Investigated federal employees’ professional backgrounds and the reasons given for their removal.",
      links: [{ label: "Read the postscript", href: "https://www.diversityprinciple.com/postscript" }]
    },
    pattDonner: {
      title: "Patt v. Donner: A Simulated Casefile for Learning Civil Procedure, 3rd Edition",
      affiliation: "UC Berkeley Law Civil Procedure Course",
      description:
        "Revising a housing discrimination casefile used to teach civil procedure at 20+ law schools, covering motions to dismiss, amendments of pleadings, discovery sanctions, and depositions. Conducting case law and evidentiary research on fair housing legislation.",
      links: [{ label: "Read the 2nd edition", href: "https://lawcat.berkeley.edu/record/667348?ln=en" }]
    },
    aiPolicy: {
      title: "AI Regulation Impact on AANHPI Civil Rights",
      affiliation: "Karthick Ramakrishnan",
      description:
        "Drafting a policy brief examining federal and state AI regulatory frameworks and legislative gaps, demonstrating risks of AI integration for marginalized communities across education, employment, and data privacy. Developed legislative recommendations to inform Congressional policymakers and AANHPI community organizations in advancing equitable AI governance."
    },
    constitutional: {
      title: "Constitutional Equality and Public Welfare",
      affiliation: "Professor Joy Milligan",
      description:
        "Conducted archival research using 1860s newspapers from the Library of Congress to examine constitutional debates surrounding the historical legacy of exclusion. Authored two literature reviews examining the relationship between government welfare spending and civic engagement, and the impact of state election laws on voter turnout.",
      links: [{ label: "Explore Library of Congress New Orleans Tribune Newspaper Collections", href: locNewspapersUrl }]
    }
  };

  const volumes = [
    {
      label: "Volume 01 / Political & Social Research",
      title: "Who Gets to Be Represented?",
      deck: "AANHPI identity / political behavior / civic participation / institutional representation",
      pages: [
        {
          title: "Who is counted?",
          context:
            "Population counts are not neutral abstractions: they shape which communities are visible.",
          visual: "population",
          projects: ["aanhpi"],
          note: "Counts shown below are the report’s Asian American and NHPI populations, alone or in combination.",
          notePlacement: "visual"
        },
        {
          title: "From identity to the ballot",
          context:
            "A closer look at political participation: one qualitative study on immigration attitudes; one comparative analysis on local voter turnout across election cycles.",
          visual: "ballot",
          projects: ["immigration", "sanDiego"]
        },
        {
          title: "Who gains access?",
          context:
            "Institutions shape access to education, in representation and curriculum. These projects bring Asian American education into conversation with university and admissions records.",
          visual: "access",
          projects: ["canon", "affirmativeAction"]
        },
        {
          title: "Representation beyond numbers",
          context:
            "Representation affects multiple levels of social life. One project focuses on who represents us politically; the other synthesizes how representation affects the workplace.",
          visual: "representation",
          projects: ["candidate", "socialStrain"]
        }
      ]
    },
    {
      label: "Volume 02 / Legal & Policy Research",
      title: "Who Does the Law Protect?",
      deck: "Civil rights / antidiscrimination protections / institutional accountability / legislative frameworks",
      pages: [
        {
          title: "When rights are violated",
          context:
            "Legal research to fight against race and sex discrimination. Use both California and federal case law.",
          visual: "rights",
          projects: ["civilRightsFirm", "amicus"]
        },
        {
          title: "Can policy keep pace?",
          context:
            "A working policy brief asks how rules and safeguards can respond to AI systems used in education, employment, and data privacy.",
          visual: "policy",
          projects: ["aiPolicy"]
        },
        {
          title: "Documenting discrimination",
          context:
            "Conduct investigative research that hold institutions accountable. Analyze public records, evidence, and legal standards that keep power in check.",
          visual: "casefile",
          projects: ["diversityPrinciple", "pattDonner"]
        },
        {
          title: "Equality, in whose terms?",
          context:
            "Archival research connects constitutional debates about exclusion with present questions of public welfare and civic participation.",
          visual: "archive",
          projects: ["constitutional"]
        }
      ]
    }
  ];

  const home = document.querySelector("#zine-home");
  const reader = document.querySelector("#zine-reader");
  const readerTitle = document.querySelector("#reader-title");
  const readerLabel = document.querySelector("#reader-volume-label");
  const readerDeck = document.querySelector(".reader-deck");
  const toc = document.querySelector("#zine-toc");
  const booklet = document.querySelector("#zine-booklet");
  const progressFill = document.querySelector("#reader-progress-fill");
  const pageCount = document.querySelector("#reader-page-count");
  const artifactDialog = document.querySelector("#artifact-dialog");
  const artifactDialogCaption = document.querySelector("#artifact-dialog-caption");
  const artifactDialogContent = document.querySelector("#artifact-dialog-content");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!home || !reader || !booklet || !toc) return;

  let activeVolume = null;
  let returnFocus = null;
  let dialogTrigger = null;
  let suppressClick = false;
  let dragState = null;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return entities[character];
    });

  const linkAttributes = (href) =>
    /^https?:\/\//i.test(href) || /\.pdf(?:[?#]|$)/i.test(href)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";

  const renderLinks = (links = []) =>
    links.length
      ? `<div class="source-links">${links
          .map(
            ({ label, href }) =>
              `<a href="${escapeHtml(href)}"${linkAttributes(href)}>${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`
          )
          .join("")}</div>`
      : "";

  const renderProject = (projectKey, inlineFolioPage = null, includeReportHighlights = false) => {
    const project = projects[projectKey];
    if (!project) return "";
    const reportHighlights = includeReportHighlights
      ? `<figure class="report-highlights" aria-label="Selected statistics from the 2026 State of AANHPIs report">
          <figcaption class="artifact-label">2026 report / numbers in focus</figcaption>
          <div class="report-highlight-geography" role="img" aria-label="California is home to 28.4 percent of Asian Americans nationally and 20.3 percent of Native Hawaiians and Pacific Islanders. It is the top state for Asian Americans and the second-largest state for NHPIs.">
            <p class="report-highlight-heading">California / share of U.S. population</p>
            <div class="report-highlight-row"><span>Asian American</span><span class="report-highlight-track"><span style="width:28.4%"></span></span><strong>28.4%</strong></div>
            <div class="report-highlight-row"><span>NHPI</span><span class="report-highlight-track"><span style="width:20.3%"></span></span><strong>20.3%</strong></div>
            <p class="artifact-caption">Top state of residence for Asian Americans; second-largest for NHPIs.</p>
          </div>
          <div class="report-origin-coverage">
            <div class="report-origin-summary"><strong>23 / 41</strong><span>Asian origin groups with reliable annual ACS estimates</span></div>
            <div class="report-origin-track" role="img" aria-label="The American Community Survey has reliable annual estimates for 23 of the 41 detailed Asian origin groups counted in the 2020 Census."><span style="width:56.1%"></span></div>
            <p class="artifact-caption">41 detailed Asian origin groups were counted by the 2020 Census.</p>
          </div>
        </figure>`
      : "";
    const projectLinks = inlineFolioPage
      ? `<div class="project-links-and-folio">
          ${renderLinks(project.links)}
          <div class="project-inline-folio"><span>${inlineFolioPage} / 04</span></div>
        </div>`
      : renderLinks(project.links);
    return `<article class="zine-project">
      <p class="project-meta">${escapeHtml(project.affiliation)}</p>
      <h4>${escapeHtml(project.title)}</h4>
      <p>${escapeHtml(project.description)}</p>
      ${reportHighlights}
      ${projectLinks}
    </article>`;
  };

  const expandButton = (src, caption, kind = "image", title = "") => {
    const targetAttribute =
      kind === "fragment"
        ? `data-artifact-target="${escapeHtml(src)}"`
        : `data-artifact-src="${escapeHtml(src)}"`;
    return `<button class="expand-artifact" type="button" ${targetAttribute} data-artifact-kind="${kind}" data-artifact-title="${escapeHtml(title)}" data-artifact-caption="${escapeHtml(caption)}">Expand</button>`;
  };

  const populationVisual = () =>
    `<div class="population-comparison" id="population-stat-chart">
    <p class="population-comparison-heading"><strong>Population count</strong><span>Change from 2020 to 2024</span></p>
    <div class="research-artifact research-artifact--stat">
      <span class="artifact-label">Asian American / alone or in combination</span>
      <dl class="population-counts">
        <div><dt>2020</dt><dd>24.0m</dd></div>
        <div><dt>2024</dt><dd>26.4m</dd></div>
      </dl>
      <div class="data-bars" role="img" aria-label="Relative bar comparison of the 2020 and 2024 Asian American population counts shown above.">
        <div class="data-bar-row"><span>2020</span><span class="data-bar-track"><span class="data-bar-fill" style="width:91%"></span></span></div>
        <div class="data-bar-row"><span>2024</span><span class="data-bar-track"><span class="data-bar-fill" style="width:100%"></span></span></div>
      </div>
    </div>
    <div class="research-artifact research-artifact--stat">
      <span class="artifact-label">NHPI / alone or in combination</span>
      <dl class="population-counts">
        <div><dt>2020</dt><dd>1.59m</dd></div>
        <div><dt>2024</dt><dd>1.7m</dd></div>
      </dl>
      <div class="data-bars" role="img" aria-label="Relative bar comparison of the 2020 and 2024 NHPI population counts shown above.">
        <div class="data-bar-row"><span>2020</span><span class="data-bar-track"><span class="data-bar-fill" style="width:94%"></span></span></div>
        <div class="data-bar-row"><span>2024</span><span class="data-bar-track"><span class="data-bar-fill" style="width:100%"></span></span></div>
      </div>
    </div>
    ${expandButton("#population-stat-chart", "AAPI population counts in 2020 and 2024; figures are reported alone or in combination.", "fragment", "AAPI Data population comparison")}
    </div>`;

  const ballotVisual = () =>
    `<div class="paper-collage">
      <span class="tape" aria-hidden="true"></span>
      <div class="paper-photo">
        <img src="img/identity-to-ballot-presentation.png" alt="Melinda Lu standing beside a presentation about San Diego Asian American voter turnout." loading="lazy" decoding="async">
      </div>
      <div class="clipping">Identity<br>to ballot<small>Issues being prioritized</small></div>
      <span class="margin-scribble" aria-hidden="true">whose message travels?</span>
    </div>
    <div class="casefile-stack" aria-label="Research methods and comparisons">
      <span>4 structured interviews / coded responses</span>
      <span>Ethnicity · generation · age · profession</span>
      <span>2020 presidential / 2022 midterm turnout</span>
      <span>200,000 Asian Americans in VoteBuilder dataset</span>
    </div>`;

  const accessVisual = () =>
    `<div class="research-artifact research-artifact--stat">
      <span class="artifact-label">Canon dataset / author education records</span>
      <div class="stat-ribbon">
        <div><strong>1,700+</strong><span>authors examined</span></div>
        <div><strong>75</strong><span>universities</span></div>
        <div><strong>1980–2022</strong><span>data coverage</span></div>
      </div>
      <p class="artifact-caption">Do Asian American authors perpetuate the model minority myth?</p>
    </div>
    <figure class="research-artifact">
      <button class="clickable-artifact" type="button" data-artifact-src="${post45Image}" data-artifact-kind="image" data-artifact-caption="Post45 Data Collective, The Canon of Asian American Literature." aria-label="Expand Post45 visualization">
        <img src="${post45Image}" alt="Post45 visualization of citations for Asian American literature." loading="lazy" decoding="async" style="display:block;width:100%;height:auto">
      </button>
      <figcaption class="artifact-caption"><a href="${post45Url}" target="_blank" rel="noopener noreferrer">Post45 Data Collective</a></figcaption>
    </figure>
    `;

  const representationVisual = () =>
    `<div class="research-artifact research-artifact--stat">
      <span class="artifact-label">Representation / coded biographies</span>
      <dl class="stat-pair"><div><dt>3,000</dt><dd>candidate biographies coded</dd></div></dl>
      <p class="artifact-caption">Vote Smart biographies contributed to a quantitative dataset for the published study.</p>
    </div>
    <div class="research-map research-map--vertical" id="social-support-map" aria-label="Literature comparison of workplace and family support and strain">
      <h4 class="workplace-chart-heading">How does representation show up in the workplace?</h4>
      <div class="research-map-row"><strong>Workplace support</strong><span>Had a greater impact than family support</span></div>
      <div class="research-map-row"><strong>Workplace strain</strong><span>Can intensify alongside family strain and burnout</span></div>
      <div class="research-map-row"><strong>Family support</strong><span>Had less impact than workplace support</span></div>
      <div class="research-map-row"><strong>Family strain</strong><span>Worsened workplace strain and burnout</span></div>
      ${expandButton("#social-support-map", "Comparison from literature on gendered racial microaggressions in STEM Workplace.", "fragment", "Workplace representation and strain")}
    </div>
    <p class="artifact-caption">Comparison from literature on gendered racial microaggressions in STEM Workplace.</p>`;

  const rightsVisual = () =>
    `<div class="archive-sheet">
      <h4>Workplace<br>civil rights</h4>
      <div class="archive-rule"></div>
      <p>Retaliation · harassment · racial discrimination</p>
      <img class="firm-logo" src="img/california-civil-rights-law-group-logo.png" alt="California Civil Rights Law Group logo">
    </div>
    <div class="casefile-stack">
      <span>Amicus brief / European Court of Human Rights</span>
      <span>Georgia defamation and sex discrimination</span>
      <span>Comparative research / U.S. federal + California standards</span>
    </div>`;

  const casefileVisual = () =>
    `<div class="investigative-book">
      <span class="investigative-book-label">Teaching material / civil procedure</span>
      <h4>Investigative<br>casefile</h4>
      <div class="investigative-book-rule"></div>
      <p>Patterns in policymaking, removal rationales</p>
    </div>
    <div class="casefile-stack">
      <span>Background investigation</span>
      <span>Case law + fair housing research</span>
      <span>Evidence review + litigation materials</span>
      <span>20+ law schools use the teaching casefile</span>
    </div>
    <p class="artifact-caption">Learning by doing.</p>`;

  const policyVisual = () =>
    `<div class="research-artifact research-artifact--stat">
      <span class="artifact-label">AI governance / conceptual policy map</span>
      <div class="research-map policy-map" id="ai-policy-map">
        <div class="research-map-row"><strong>Federal</strong><span>Executive Orders · Congressional bills and proposals</span></div>
        <div class="research-map-row"><strong>State</strong><span>Compare applicable state frameworks, laws, and proposals by jurisdiction</span></div>
        <div class="research-map-row"><strong>Questions</strong><span>Education · employment · data privacy · civil rights</span></div>
        <div class="research-map-row"><strong>Policy work</strong><span>Legislative recommendations and accountability protections</span></div>
        ${expandButton("#ai-policy-map", "Conceptual framework for comparing federal proposals, state rules, civil-rights questions, and policy interventions.", "fragment", "AI policy framework")}
      </div>
    </div>`;

  const archiveVisual = () =>
    `<div class="newspaper-stack">
      <div class="newspaper-sheet">
        <span class="newspaper-kicker">4 newspapers from Library of Congress collections</span>
        <h4>1860s<br>Newspaper Archive</h4>
        <div class="newspaper-columns">
          <p>Constitutional equality</p>
          <p>Historical exclusion</p>
          <p>Public welfare</p>
        </div>
      </div>
    </div>
    <div class="casefile-stack">
      <span>Archival newspaper research</span>
      <span>Constitutional debates + exclusion</span>
      <span>Welfare spending + civic engagement</span>
      <span>Public welfare + civic participation</span>
    </div>`;

  const visuals = {
    population: populationVisual,
    ballot: ballotVisual,
    access: accessVisual,
    representation: representationVisual,
    rights: rightsVisual,
    casefile: casefileVisual,
    policy: policyVisual,
    archive: archiveVisual
  };

  const renderPage = (page, index, volumeIndex) => {
    const visual = visuals[page.visual]();
    const pageType = volumeIndex === 0 ? "political" : "legal";
    const inlineFolioPage = volumeIndex === 1 || index < 3 ? String(index + 1).padStart(2, "0") : null;
    const projectsHtml = page.projects
      .map((projectKey, projectIndex) => {
        const projectFolio =
          (volumeIndex === 0 && index === 0 ? projectIndex === 0 : projectIndex === page.projects.length - 1)
            ? inlineFolioPage
            : null;
        return renderProject(projectKey, projectFolio, volumeIndex === 0 && index === 0 && projectIndex === 0);
      })
      .join("");
    const noteClass = page.notePlacement === "visual" ? "research-note research-note--visual" : "research-note";
    const noteHtml = page.note ? `<p class="${noteClass}">${escapeHtml(page.note)}</p>` : "";
    const visualNote = page.notePlacement === "visual" ? noteHtml : "";
    const copyNote = page.notePlacement === "visual" ? "" : noteHtml;
    return `<article class="zine-page zine-page--${pageType}-${String(index + 1).padStart(2, "0")}" id="zine-page-${index}" data-page-index="${index}" aria-labelledby="zine-page-title-${index}">
      <div class="zine-page-mast"><span>The Questions I Ask / ${volumeIndex + 1 === 1 ? "Political & Social" : "Law & policy"}</span></div>
      <header class="zine-page-heading">
        <span class="zine-page-number">${String(index + 1).padStart(2, "0")}</span>
        <h3 id="zine-page-title-${index}">${escapeHtml(page.title)}</h3>
      </header>
      <div class="zine-page-layout">
        <aside class="zine-visual-column" aria-label="Research artifacts and visual context">${visual}${visualNote}</aside>
        <div class="zine-page-copy">
          <p class="zine-page-context">${escapeHtml(page.context)}</p>
          ${page.visual === "policy" ? `<div class="paper-collage policy-polaroid">
            <span class="tape" aria-hidden="true"></span>
            <div class="clipping">Who is accountable when automated decisions affect civil rights?</div>
          </div>` : ""}
          <div class="zine-projects">${projectsHtml}</div>
          ${copyNote}
        </div>
      </div>
      ${inlineFolioPage ? "" : `<footer class="zine-folio"><span>${String(index + 1).padStart(2, "0")} / 04</span></footer>`}
    </article>`;
  };

  const setProgress = () => {
    const pages = Array.from(booklet.querySelectorAll(".zine-page"));
    if (!pages.length) return;
    const scrollPosition = booklet.scrollLeft + 1;
    let activeIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;
    pages.forEach((page, index) => {
      const relativeLeft = page.getBoundingClientRect().left - booklet.getBoundingClientRect().left + booklet.scrollLeft;
      const distance = Math.abs(relativeLeft - scrollPosition);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        activeIndex = index;
      }
    });
    const percent = ((activeIndex + 1) / pages.length) * 100;
    progressFill.style.width = `${percent}%`;
    pageCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
    toc.querySelectorAll("button").forEach((button, index) => {
      if (index === activeIndex) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  };

  const scrollToPage = (index) => {
    const page = booklet.querySelector(`[data-page-index="${index}"]`);
    if (!page) return;
    const left = page.getBoundingClientRect().left - booklet.getBoundingClientRect().left + booklet.scrollLeft;
    booklet.scrollTo({ left, behavior: reducedMotion.matches ? "auto" : "smooth" });
  };

  const openVolume = (volumeIndex, trigger) => {
    const volume = volumes[volumeIndex];
    if (!volume) return;
    activeVolume = volumeIndex;
    returnFocus = trigger;
    home.hidden = true;
    reader.hidden = false;
    readerLabel.textContent = volume.label;
    readerTitle.textContent = volume.title;
    readerDeck.textContent = volume.deck;
    readerDeck.hidden = !volume.deck;
    toc.innerHTML = volume.pages
      .map(
        (page, index) =>
          `<button type="button" data-go-page="${index}">${String(index + 1).padStart(2, "0")} / ${escapeHtml(page.title)}</button>`
      )
      .join("");
    booklet.innerHTML = volume.pages.map((page, index) => renderPage(page, index, volumeIndex)).join("");
    booklet.scrollLeft = 0;
    setProgress();
    reader.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "auto" : "smooth" });
    const firstTocButton = toc.querySelector("button");
    firstTocButton?.focus({ preventScroll: true });
  };

  const closeVolume = () => {
    reader.hidden = true;
    home.hidden = false;
    activeVolume = null;
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    home.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "auto" : "smooth" });
  };

  document.querySelectorAll("[data-open-volume]").forEach((button) => {
    button.addEventListener("click", () => openVolume(Number(button.dataset.openVolume), button));
  });

  reader.querySelector("[data-return-home]")?.addEventListener("click", closeVolume);
  toc.addEventListener("click", (event) => {
    const button = event.target.closest("[data-go-page]");
    if (!button) return;
    scrollToPage(Number(button.dataset.goPage));
  });

  let scrollFrame = 0;
  booklet.addEventListener(
    "scroll",
    () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(setProgress);
    },
    { passive: true }
  );

  booklet.addEventListener("keydown", (event) => {
    if (!activeVolume || event.altKey || event.ctrlKey || event.metaKey) return;
    const pages = booklet.querySelectorAll(".zine-page");
    const current = Number(toc.querySelector('[aria-current="page"]')?.dataset.goPage || 0);
    if (event.key === "ArrowRight" && current < pages.length - 1) {
      event.preventDefault();
      scrollToPage(current + 1);
    } else if (event.key === "ArrowLeft" && current > 0) {
      event.preventDefault();
      scrollToPage(current - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToPage(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToPage(pages.length - 1);
    }
  });

  booklet.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button, a")) return;
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: booklet.scrollLeft,
      dragging: false
    };
  });

  booklet.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    const distance = event.clientX - dragState.startX;
    if (!dragState.dragging && Math.abs(distance) > 5) {
      dragState.dragging = true;
      booklet.classList.add("is-dragging");
      booklet.setPointerCapture(event.pointerId);
    }
    if (dragState.dragging) {
      event.preventDefault();
      booklet.scrollLeft = dragState.startScroll - distance;
    }
  });

  const endDrag = (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    if (dragState.dragging) {
      suppressClick = true;
      booklet.classList.remove("is-dragging");
      if (booklet.hasPointerCapture(event.pointerId)) booklet.releasePointerCapture(event.pointerId);
      window.setTimeout(() => {
        suppressClick = false;
      }, 0);
    }
    dragState = null;
  };

  booklet.addEventListener("pointerup", endDrag);
  booklet.addEventListener("pointercancel", endDrag);
  booklet.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
  });

  booklet.addEventListener("click", (event) => {
    const target = event.target.closest("[data-artifact-src], [data-artifact-target]");
    if (!target) return;
    const src = target.dataset.artifactSrc;
    const kind = target.dataset.artifactKind || "image";
    const title = target.dataset.artifactTitle || target.dataset.artifactCaption || "Research artifact";
    artifactDialogCaption.textContent = target.dataset.artifactCaption || title;
    artifactDialogContent.replaceChildren();
    if (kind === "fragment") {
      const source = booklet.querySelector(target.dataset.artifactTarget);
      if (!source) return;
      const copy = source.cloneNode(true);
      copy.removeAttribute("id");
      copy.querySelectorAll(".expand-artifact, [data-artifact-src], [data-artifact-target]").forEach((button) => button.remove());
      artifactDialogContent.append(copy);
    } else {
      const image = document.createElement("img");
      image.src = src;
      image.alt = title;
      image.loading = "eager";
      artifactDialogContent.append(image);
    }
    dialogTrigger = target;
    if (typeof artifactDialog.showModal === "function") artifactDialog.showModal();
    else artifactDialog.setAttribute("open", "");
    artifactDialog.querySelector("button[type='submit']")?.focus({ preventScroll: true });
  });

  artifactDialog.addEventListener("close", () => {
    artifactDialogContent.replaceChildren();
    if (dialogTrigger?.isConnected) dialogTrigger.focus({ preventScroll: true });
  });

  artifactDialog.addEventListener("click", (event) => {
    if (event.target === artifactDialog && typeof artifactDialog.close === "function") artifactDialog.close();
  });
})();
