{
  theme: "dark",
  // Accessible colours on top of Mermaid's dark theme (WCAG 2.2 AA audit,
  // December 2026). Measured against the page background, #27262b:
  //  - edge labels: #ccc on #3d3d3d is 6.8:1 (the theme's #585858 was 4.4:1);
  //  - mind map sections (cScale1–11): light fills with #1a1a1a labels,
  //    and their lines 5.0–11.6:1 on the page (the theme's lines were
  //    1.1–1.9:1). cScaleInv colours each node's underline, which matches
  //    its fill so the line disappears;
  //  - mind map root (git0): white on the site's purple #7c4dff, 4.8:1
  //    (was #2c2c2c on grey, 3.4:1);
  //  - pie slices use the same cScale fills, so their labels are dark too
  //    (the theme's #ccc dropped to 1.9:1 on the lighter slices).
  themeVariables: {
    edgeLabelBackground: "#3d3d3d",
    git0: "#7c4dff",
    gitBranchLabel0: "#ffffff",
    pieSectionTextColor: "#1a1a1a",
    cScale1: "#80cbc4",  cScaleInv1: "#80cbc4",  cScaleLabel1: "#1a1a1a",
    cScale2: "#f4b400",  cScaleInv2: "#f4b400",  cScaleLabel2: "#1a1a1a",
    cScale3: "#90caf9",  cScaleInv3: "#90caf9",  cScaleLabel3: "#1a1a1a",
    cScale4: "#e57373",  cScaleInv4: "#e57373",  cScaleLabel4: "#1a1a1a",
    cScale5: "#a5d6a7",  cScaleInv5: "#a5d6a7",  cScaleLabel5: "#1a1a1a",
    cScale6: "#b39ddb",  cScaleInv6: "#b39ddb",  cScaleLabel6: "#1a1a1a",
    cScale7: "#ffab91",  cScaleInv7: "#ffab91",  cScaleLabel7: "#1a1a1a",
    cScale8: "#80deea",  cScaleInv8: "#80deea",  cScaleLabel8: "#1a1a1a",
    cScale9: "#f48fb1",  cScaleInv9: "#f48fb1",  cScaleLabel9: "#1a1a1a",
    cScale10: "#c5e1a5", cScaleInv10: "#c5e1a5", cScaleLabel10: "#1a1a1a",
    cScale11: "#ffe082", cScaleInv11: "#ffe082", cScaleLabel11: "#1a1a1a"
  }
}
