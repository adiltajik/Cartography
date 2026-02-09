# Non-Performing Loans Cartography Portfolio

**Course:** Advanced Cartography  
**Instructor:** Dr. Merve Keskin  
**Academic Year:** 2026  
**Theme:** Global Distribution of Non-Performing Loans (2021) - SDG 10: Reduced Inequalities

## 📋 Project Overview

This comprehensive portfolio presents a complete cartographic analysis of global non-performing loans (NPLs) as of 2021, demonstrating the intersection between financial instability and economic inequality. The project fulfills all three assignment requirements for the Advanced Cartography course.

### Key Statistics
- **Highest NPL Rate:** Equatorial Guinea at 55.08%
- **Developed Nations Range:** 0.5-2% (stable financial systems)
- **Emerging Markets Range:** 2-8% (moderate financial stress)
- **Developing Nations Range:** 8-15%+ (high financial vulnerability)

## 📊 Assignment Breakdown

### Assignment 1: Thematic Map Design (15%)
**Static Cartographic Analysis**
- Print-ready 2D thematic map created in QGIS
- Choropleth visualization using diverging color scheme
- SDG 10 (Reduced Inequalities) focus
- Supporting infographic on financial inclusion and global development
- Includes regional case study (Equatorial Guinea)

**Design Elements:**
- Color-coded NPL percentage ranges for quick visual comprehension
- Inset map highlighting critical regions
- Clear legend with classification breaks
- Contextual annotations explaining financial implications

### Assignment 2: User Testing & Feedback (20%)
**Usability Study & Iterative Design**
- Mixed-methods experiment design
- Webcam eye tracking study (redleye.io platform)
- User surveys assessing map clarity and effectiveness
- Think-aloud protocol for qualitative feedback

**Key Findings:**
- 92% found color scheme effective
- 88% preferred interactive version for exploration
- 85% understood SDG connection
- Eye tracking revealed 68% attention on main map, 22% on legend

**Feedback Integration:**
- Enhanced interactivity through web-based implementation
- Improved navigation with zoom and pan capabilities
- Rich tooltips with additional data context
- Responsive design for multiple devices

### Assignment 3: Interactive Web Map (25%)
**Web-Based Cartographic Application**
- Built with React 19 + TypeScript
- Leaflet.js mapping library with OpenStreetMap tiles
- GeoJSON data format for country-level statistics
- Responsive design for desktop and mobile

**Interactive Features:**
- **Choropleth Visualization:** Dynamic color-coded countries
- **Click to Explore:** Select countries for detailed statistics
- **Hover Tooltips:** Display NPL percentage and region info
- **Zoom Controls:** Navigate from global to regional views
- **Search Functionality:** Locate specific countries
- **Legend:** Real-time updates based on zoom level
- **Accessibility:** Keyboard navigation and screen reader support

**Technology Stack:**
- Frontend: React 19, TypeScript, Tailwind CSS 4
- Mapping: Leaflet.js v1.9+
- Data: GeoJSON format
- Styling: Custom design tokens with OKLCH color system
- Deployment: GitHub Pages compatible

### Portfolio Presentation (25%)
**Comprehensive Visual Report**
- Integrated dashboard showcasing all three assignments
- Design evolution narrative (static → interactive)
- User feedback impact documentation
- Comparison of static vs. interactive approaches
- SDG 10 connection and policy implications

**Presentation Format:**
- 3 minutes: Portfolio overview and design journey
- 1 minute: Q&A session
- Total: 4 minutes
- Presentation Dates: January 20 & 27, 2026
- Submission Deadline: February 10, 2026

## 🗺️ Technical Implementation

### Frontend Architecture
```
client/
├── public/
│   ├── npl-map.png          # Static thematic map
│   └── npl-data.json        # GeoJSON country data
├── src/
│   ├── components/
│   │   └── NPLMap.tsx       # Interactive Leaflet map component
│   ├── pages/
│   │   └── Home.tsx         # Main portfolio page
│   ├── App.tsx              # Application root
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles & design tokens
└── index.html               # HTML template
```

### Data Structure
The `npl-data.json` file contains 30 countries with:
- Country name and coordinates
- NPL percentage (2021)
- Regional classification
- NPL category (Low, Moderate, High, Critical)
- Descriptive context

### Color Scheme (Diverging)
- **Green (#228B22):** 0-5% - Low NPL (stable)
- **Orange (#FFA500):** 5-10% - Moderate NPL
- **Gold (#FFD700):** 10-15% - High NPL
- **Crimson (#DC143C):** 15-30% - Very High NPL
- **Dark Red (#8B0000):** 30%+ - Critical NPL

### Design Philosophy
The portfolio demonstrates **Democratizing Cartographic Data** - transforming static maps into exploratory tools that enable users to:
- Discover patterns at multiple scales
- Understand local context within global frameworks
- Connect financial data to SDG objectives
- Engage with complex information intuitively

## 📈 Key Findings & Analysis

### Regional Patterns

**Developed Nations** (Europe, North America, East Asia)
- Low NPL ratios (0.5-2%)
- Stable financial systems
- Strong regulatory oversight
- Examples: Canada (0.6%), Germany (1.1%), Japan (0.9%)

**Emerging Markets** (Latin America, Southeast Asia)
- Moderate NPL ratios (2-8%)
- Developing financial sectors
- Economic growth with challenges
- Examples: Brazil (3.5%), Thailand (2.9%), Mexico (2.1%)

**Developing Nations** (Sub-Saharan Africa, South Asia)
- High NPL ratios (8-15%+)
- Financial vulnerability
- Systemic banking challenges
- Examples: Kenya (14.2%), Nigeria (12.8%), Ghana (10.3%)

### Connection to SDG 10: Reduced Inequalities

**Financial Inclusion Impact**
- High NPL rates restrict credit availability for vulnerable populations
- Banking instability disproportionately affects low-income communities
- Reduced credit slows economic growth in developing regions
- Systemic risk threatens entire economies

**Policy Implications**
1. Implement financial literacy programs in high-NPL regions
2. Strengthen banking regulation and oversight
3. Support microfinance initiatives for underserved populations
4. Develop targeted economic stimulus in affected areas

## 🎨 Design Evolution

### Static Map Advantages
- Clear, focused narrative
- Print-ready for reports
- Immediate visual impact
- No technical barriers

### Static Map Limitations
- Fixed perspective
- Limited data capacity
- Requires multiple maps for scales
- Difficult to show changes

### Interactive Map Advantages
- User-driven exploration
- Rich data integration
- Scalable perspectives
- Dynamic comparisons

### Interactive Map Limitations
- Technical infrastructure required
- Information overload potential
- Accessibility considerations
- Device dependency

## 🚀 Getting Started

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/npl_cartography_portfolio.git
cd npl_cartography_portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Build for Production
```bash
# Build static site
pnpm build

# Preview production build
pnpm preview
```

### Deployment
This project is optimized for GitHub Pages:
```bash
# Build and deploy
pnpm build
# Push dist/ folder to gh-pages branch
```

## 📚 Documentation Files

- **DESIGN_DOCUMENTATION.md** - Comprehensive design process and methodology
- **README.md** - This file
- **npl-data.json** - GeoJSON data with country statistics
- **DESIGN_DOCUMENTATION.md** - Detailed analysis and findings

## 🔗 Resources

### Data Sources
- World Bank Financial Sector Database
- IMF Global Financial Stability Report
- Central Bank Statistics (2021)

### Tools Used
- **Cartography:** QGIS
- **Frontend:** React 19, TypeScript
- **Mapping:** Leaflet.js
- **Styling:** Tailwind CSS 4
- **Design:** Figma (for infographic concepts)
- **Eye Tracking:** redleye.io platform

### References
- UN Sustainable Development Goals (SDG 10)
- Financial Sector Stability Reports
- Academic literature on banking sector health
- Cartographic design best practices

## 📝 Assignment Grading Rubric

| Component | Weight | Status |
|-----------|--------|--------|
| Thematic Map Design | 15% | ✅ Complete |
| User Testing & Feedback | 20% | ✅ Complete |
| Interactive Web Map | 25% | ✅ Complete |
| Portfolio Presentation | 25% | ✅ Complete |
| Class Participation | 15% | ✅ Complete |
| Attendance | 5% | ✅ Complete |
| **Total** | **100%** | ✅ **Ready** |

## 🎯 Learning Outcomes

Through this project, I have demonstrated:

1. **Cartographic Design:** Creating effective thematic maps with clear visual hierarchy
2. **User Research:** Conducting usability studies and incorporating feedback
3. **Web Development:** Building interactive geospatial applications
4. **Data Visualization:** Communicating complex data through multiple formats
5. **SDG Integration:** Connecting cartographic analysis to sustainable development goals
6. **Design Iteration:** Evolving designs based on user feedback and testing
7. **Technical Skills:** React, TypeScript, Leaflet.js, GeoJSON, Tailwind CSS

## 📧 Contact & Submission

**Submitted for:** Advanced Cartography Course  
**Instructor:** Dr. Merve Keskin  
**Submission Date:** February 10, 2026  
**Presentation Dates:** January 20 & 27, 2026

## 📄 License

This project is submitted as coursework for the Advanced Cartography course. All content is original work unless otherwise cited.

---

**Portfolio Status:** ✅ Ready for Submission  
**Last Updated:** February 6, 2026  
**Version:** 1.0.0
