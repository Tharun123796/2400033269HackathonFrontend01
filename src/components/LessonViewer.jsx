import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Circle,
  BookOpen,
  Clock,
  Award,
  Play,
  FileText,
  Video,
  Lightbulb
} from 'lucide-react';

export function LessonViewer({ lesson, onClose, onComplete }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);

  const lessonContent = {
    1: { 
      title: 'Water Conservation Fundamentals',
      sections: [
        {
          title: 'Introduction to Water Conservation',
          type: 'video',
          content: `Water is our planet's most precious resource, yet we often take it for granted. In this lesson, you'll learn why water conservation matters and how your daily choices can make a significant impact.
          
Did you know that less than 1% of Earth's water is available for human use? The rest is either saltwater or locked in ice caps. As populations grow and climate patterns shift, water scarcity is becoming a critical global challenge.

Key Facts:
• The average person uses 80-100 gallons of water per day
• 70% of the world's freshwater is used for agriculture
• Simple changes can reduce household water use by 30-50%

By implementing water-saving techniques, you're not just lowering your utility bills—you're contributing to a more sustainable future for everyone.`,
          duration: '10 min'
        },
        {
          title: 'Indoor Water-Saving Techniques',
          type: 'text',
          content: `Let's explore practical ways to conserve water inside your home:

**Bathroom (accounts for 50% of home water use):**

1. Install Low-Flow Fixtures
   • Low-flow showerheads use 2.0 GPM vs standard 5.0 GPM
   • Dual-flush toilets save up to 67% water per flush
   • Faucet aerators reduce flow by 30-50%

2. Smart Showering Habits
   • Reduce shower time by 2 minutes = save 3,650 gallons/year
   • Turn off water while soaping or shampooing
   • Use a shower timer or music playlist to track time

3. Toilet Tips
   • Don't use toilet as a wastebasket
   • Check for leaks by adding food coloring to tank
   • Upgrade older toilets (pre-1994 models use 3.5+ gallons per flush)

**Kitchen Techniques:**

1. Dishwashing Efficiency
   • Run dishwasher only when full (saves 3,870 gallons/year)
   • Modern dishwashers use less water than hand-washing
   • Scrape plates instead of pre-rinsing

2. Smart Cooking Practices
   • Reuse pasta/vegetable cooking water for plants
   • Keep drinking water in the fridge instead of running tap
   • Thaw food in refrigerator, not under running water`,
          duration: '15 min'
        },
        {
          title: 'Outdoor Water Conservation',
          type: 'text',
          content: `Outdoor water use accounts for 30% of household consumption. Here's how to reduce it:

**Lawn & Garden:**

1. Watering Best Practices
   • Water early morning (4-6 AM) to minimize evaporation
   • Water deeply but infrequently (encourages deep root growth)
   • Adjust sprinklers to avoid watering pavement
   • Use drip irrigation systems (90-95% efficient)

2. Landscaping Choices
   • Choose native, drought-resistant plants
   • Group plants by water needs (hydrozoning)
   • Use mulch to retain soil moisture (reduces evaporation by 70%)
   • Consider xeriscaping for low-water landscapes

3. Smart Technology
   • Install rain sensors on irrigation systems
   • Use smart controllers that adjust to weather
   • Collect rainwater in barrels for garden use

**Pool & Outdoor Features:**

1. Pool Maintenance
   • Use pool covers to prevent evaporation (saves 1,000+ gallons/month)
   • Lower water level to reduce splash-out
   • Check for leaks regularly

2. Outdoor Cleaning
   • Use broom instead of hose for driveway/sidewalk
   • Wash car with bucket and sponge (saves 80 gallons)
   • Clean windows with spray bottle, not hose`,
          duration: '12 min'
        },
        {
          title: 'Leak Detection & Repair',
          type: 'interactive',
          content: `Water leaks waste 1 trillion gallons annually in the US alone. Learn to find and fix them:

**Common Leak Sources:**

1. Toilet Leaks (most common)
   • Silent leaks can waste 200+ gallons/day
   • Test: Drop food coloring in tank; if it appears in bowl without flushing, you have a leak
   • Usually caused by worn flapper valves ($10-20 fix)

2. Faucet Drips
   • One drip per second = 3,000 gallons/year
   • Usually needs new washer or O-ring
   • Easy DIY fix in 30 minutes

3. Pipe Leaks
   • Check under sinks and around water heater
   • Look for water stains, mold, or musty odors
   • Address immediately to prevent structural damage

**DIY Leak Detection:**

Step 1: Check Your Water Meter
   • Turn off all water in your home
   • Note the meter reading
   • Wait 1-2 hours without using any water
   • Check meter again—if it changed, you have a leak

Step 2: Inspect Fixtures
   • Check all faucets, showerheads, and toilets
   • Look for visible drips or moisture
   • Test toilet flappers with food coloring

Step 3: Monitor Your Bill
   • Sudden increases indicate potential leaks
   • Track usage month-to-month
   • A family of four should use <12,000 gallons/month

**When to Call a Professional:**
• Leaks in walls or under floors
• Water heater issues
• Main line problems
• Significant unexplained water use`,
          duration: '10 min'
        },
        {
          title: 'Quiz & Action Plan',
          type: 'quiz',
          content: `Test your knowledge and create your personal water conservation plan:

**Knowledge Check:**

1. How much water can a low-flow showerhead save compared to a standard one?
   a) 10-20%
   b) 30-40%
   c) 50-60% ✓
   d) 70-80%

2. What time of day is best for watering your lawn?
   a) Mid-day (noon)
   b) Early morning (4-6 AM) ✓
   c) Evening (6-8 PM)
   d) Late night (10 PM)

3. How much water can a dripping faucet waste per year?
   a) 100 gallons
   b) 500 gallons
   c) 1,000 gallons
   d) 3,000 gallons ✓

**Your Action Plan:**

Choose 3-5 actions to implement this week:

☐ Install low-flow showerheads in all bathrooms
☐ Fix any dripping faucets or running toilets
☐ Reduce shower time by 2-3 minutes
☐ Only run dishwasher when full
☐ Water lawn in early morning only
☐ Add mulch around plants and garden beds
☐ Collect rainwater for outdoor use
☐ Replace old toilet with dual-flush model
☐ Install faucet aerators
☐ Check for leaks using meter test

**Tracking Your Impact:**

Calculate your potential savings:
• Each minute shorter shower: 2.5 gallons
• Fixing one dripping faucet: 3,000 gallons/year
• Low-flow showerhead: 2,900 gallons/year
• Efficient dishwasher use: 3,870 gallons/year

Congratulations! You now have the knowledge to significantly reduce your water footprint. Remember, every drop counts!`,
          duration: '8 min'
        }
      ]
    },
    2: { 
      title: 'Solar Energy for Beginners',
      sections: [
        {
          title: 'How Solar Energy Works',
          type: 'video',
          content: `Welcome to the fascinating world of solar energy! Let's understand how we can harness the sun's power to create clean, renewable electricity.

**The Science Behind Solar:**

Solar panels (photovoltaic cells) convert sunlight directly into electricity through the photovoltaic effect:

1. Photons from sunlight strike the solar panel
2. They knock electrons loose from atoms in the silicon cells
3. These electrons flow through the circuit, creating electric current
4. An inverter converts DC power to AC power for home use

**Types of Solar Systems:**

1. Grid-Tied Systems (most common)
   • Connected to utility grid
   • Excess power sold back to utility
   • No batteries needed
   • Lowest cost option

2. Off-Grid Systems
   • Completely independent
   • Requires battery storage
   • Higher upfront cost
   • Total energy independence

3. Hybrid Systems
   • Connected to grid with battery backup
   • Power during outages
   • Optimizes self-consumption
   • Maximum flexibility

**Solar Panel Types:**

Monocrystalline (most efficient)
• 15-22% efficiency
• Best for limited space
• Higher cost, longer lifespan

Polycrystalline
• 13-16% efficiency
• Lower cost
• Good for larger installations

Thin Film
• 10-13% efficiency
• Flexible and lightweight
• Works better in low light`,
          duration: '15 min'
        },
        {
          title: 'Is Solar Right for Your Home?',
          type: 'text',
          content: `Before investing in solar, evaluate these key factors:

**1. Roof Assessment:**

Ideal Conditions:
• South-facing roof (Northern hemisphere)
• 15-40 degree angle
• No shading from trees/buildings
• Good structural condition
• At least 15-20 years of remaining life

Roof Types:
✓ Asphalt shingle (easiest installation)
✓ Metal (excellent durability)
✓ Tile (requires special mounting)
✗ Wood shake (difficult, often not recommended)

**2. Sun Exposure:**

Peak Sun Hours Needed:
• 4+ hours daily for good ROI
• Calculate your location's average
• Consider seasonal variations
• Account for local weather patterns

Shading Analysis:
• Even partial shade reduces output significantly
• Morning shade is better than afternoon shade
• Consider future tree growth
• Trim or remove problematic vegetation

**3. Energy Consumption:**

Review your electric bills:
• High usage = better ROI
• Look at annual consumption
• Identify usage patterns
• Consider future changes (EV, additions)

**4. Financial Considerations:**

System Costs (2025 average):
• $2.50-3.50 per watt installed
• Typical 6kW system: $15,000-21,000
• Federal tax credit: 30% of cost
• State/local incentives vary

Payback Period:
• Typically 6-12 years
• Depends on electricity rates
• Factor in incentives
• Consider rising utility costs

Financing Options:
• Cash purchase (best ROI)
• Solar loans
• Home equity loans
• Power Purchase Agreements (PPA)
• Solar leases

**5. Local Regulations:**

Check requirements:
• HOA approval (if applicable)
• Building permits
• Electrical permits
• Utility interconnection agreement
• Net metering policies`,
          duration: '20 min'
        },
        {
          title: 'Installation Process & Maintenance',
          type: 'text',
          content: `Understanding installation and upkeep helps you make informed decisions:

**Installation Timeline:**

Week 1-2: Planning & Design
• Site assessment
• System design
• Permit applications
• Utility interconnection paperwork

Week 3-4: Approval Wait
• Building department review
• HOA approval (if needed)
• Utility approval
• Equipment ordering

Week 5-6: Installation
• Day 1: Roof mounting and panels
• Day 2: Electrical work and inverter
• Day 3: Connection and testing
• Most installs complete in 1-3 days

Week 7-8: Inspection & Activation
• Building inspector approval
• Utility final inspection
• System activation
• Monitoring setup

**System Components:**

1. Solar Panels (25-30 year lifespan)
• Typically 60-72 cells per panel
• 250-400 watts each
• Warranty: 25 years at 80%+ output

2. Inverter (10-15 year lifespan)
• Converts DC to AC power
• String inverters vs microinverters
• Warranty: 10-25 years
• Plan for replacement

3. Mounting System
• Secures panels to roof
• Allows for thermal expansion
• Maintains roof waterproofing
• 25+ year lifespan

4. Monitoring System
• Real-time production data
• Performance alerts
• Historical tracking
• Mobile app access

**Maintenance Requirements:**

Monthly:
• Check monitoring system
• Verify production levels
• Look for obvious issues

Annually:
• Inspect mounting hardware
• Check electrical connections
• Clean panels if needed (rain usually sufficient)
• Review inverter performance

Professional Inspection:
• Every 3-5 years recommended
• Check all electrical connections
• Inspect mounting integrity
• Test system performance

**Common Issues:**

Reduced Output:
• Shading from tree growth
• Dirt/debris buildup
• Equipment malfunction
• Grid issues

Physical Damage:
• Hail, falling branches
• Most panels withstand 1" hail
• Homeowners insurance typically covers
• Quick repairs essential

Inverter Problems:
• Most common system issue
• Usually displays error codes
• May need professional service
• Track warranty coverage`,
          duration: '18 min'
        },
        {
          title: 'Maximizing Your Solar Investment',
          type: 'interactive',
          content: `Learn strategies to get the most from your solar system:

**Energy Usage Optimization:**

1. Time-of-Use Strategy
• Shift high-energy tasks to sunny hours
• Run dishwasher/laundry mid-day
• Charge devices during peak production
• Pre-cool/heat house before evening

2. Battery Storage Considerations
• Store excess daytime production
• Use stored power during peak rates
• Backup power during outages
• Maximize self-consumption

3. Monitor & Adjust
• Review production data weekly
• Compare to consumption patterns
• Identify efficiency opportunities
• Track seasonal variations

**Future Considerations:**

Electric Vehicle Charging:
• Add 2-3kW for EV charging
• Plan for increased capacity
• Optimize charging times
• Consider dedicated EV panels

Home Additions:
• Design for expansion
• Leave room for more panels
• Upgrade inverter if needed
• Plan electrical capacity

Smart Home Integration:
• Automated energy management
• Solar-aware thermostats
• Smart appliances
• Load balancing systems

**Financial Optimization:**

1. Tax Benefits
• 30% federal tax credit (through 2032)
• State incentives (vary by location)
• Property tax exemptions
• Accelerated depreciation (businesses)

2. Net Metering
• Understand your utility's policy
• Track credits accurately
• Optimize system size
• Monitor credit rollover

3. Increased Home Value
• Average increase: $15,000-20,000
• Faster sales in many markets
• Transferable warranties add value
• Document all improvements

**Your Solar Action Plan:**

✓ Assess your roof and sun exposure
✓ Review 12 months of electric bills
✓ Get 3-5 quotes from installers
✓ Verify licenses and insurance
✓ Check reviews and references
✓ Understand warranties fully
✓ Review financing options
✓ Calculate your ROI
✓ Plan for system monitoring
✓ Schedule annual maintenance

Congratulations! You now understand solar energy fundamentals and can make informed decisions about solar for your home.`,
          duration: '15 min'
        }
      ]
    },
    // Add more lessons...
  };

  const currentLessonContent = lessonContent[lesson.id] || lessonContent[1];
  const sections = currentLessonContent.sections;
  const progress = ((currentSection + 1) / sections.length) * 100;

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCompletedSections([...completedSections, currentSection]);
      setCurrentSection(currentSection + 1);
    } else {
      // Lesson complete
      setCompletedSections([...completedSections, currentSection]);
      onComplete(lesson.id);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const goToSection = (index) => {
    setCurrentSection(index);
  };

  const getSectionIcon = (type) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'quiz': return <Lightbulb className="h-4 w-4" />;
      case 'interactive': return <Play className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="w-full max-w-none my-8 shadow-2xl">
          {/* Header */}
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-cyan-50">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                  <CardTitle className="text-2xl">{currentLessonContent.title}</CardTitle>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Badge variant="secondary">{lesson.level}</Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{lesson.duration}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" onClick={onClose}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Close
              </Button>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardHeader>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar - Section Navigation */}
            <div className="lg:w-64 border-b lg:border-b-0 lg:border-r bg-gray-50 p-4">
              <h3 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                Lesson Sections
              </h3>
              <div className="space-y-1">
                {sections.map((section, index) => (
                  <button
                    key={index}
                    onClick={() => goToSection(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      currentSection === index
                        ? 'bg-blue-100 text-blue-900 border-2 border-blue-300'
                        : completedSections.includes(index)
                        ? 'bg-green-50 text-green-900 hover:bg-green-100'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {completedSections.includes(index) ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400" />
                      )}
                      <div className="flex-1">
                        <div className="text-xs text-muted-foreground">Section {index + 1}</div>
                        <div className="font-medium text-sm">{section.title}</div>
                      </div>
                      {getSectionIcon(section.type)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-6 lg:p-8">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  {getSectionIcon(sections[currentSection].type)}
                  <h2 className="text-2xl font-bold">{sections[currentSection].title}</h2>
                  <Badge variant="outline">{sections[currentSection].duration}</Badge>
                </div>
                <Separator className="mb-6" />
              </div>

              {/* Section Content */}
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-wrap leading-relaxed">
                  {sections[currentSection].content}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentSection === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                
                <div className="text-sm text-muted-foreground">
                  Section {currentSection + 1} of {sections.length}
                </div>

                <Button
                  onClick={handleNext}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {currentSection === sections.length - 1 ? (
                    <>
                      Complete Lesson
                      <Award className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Next Section
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
