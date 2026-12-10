$ErrorActionPreference = 'Stop'
$root = 'C:\Users\USER\Downloads\Claude\revamp'
$base = 'https://samuelshodunke.com'
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-File($name){ [System.IO.File]::ReadAllText((Join-Path $root $name), [System.Text.Encoding]::UTF8) }
function Write-File($name,$text){ [System.IO.File]::WriteAllText((Join-Path $root $name), $text, $utf8) }
function Esc($s){ $s -replace '&','&amp;' -replace '"','&quot;' }

$person = [ordered]@{
  '@type'='Person'; '@id'="$base/#person"; name='Shodunke Samuel'; url="$base/"
  image="$base/images/samuel.jpg"; jobTitle='CRM & Automation Specialist, AI Agent Developer'
  description='Samuel Shodunke builds CRM systems, follow-up automations, sales funnels and AI agents that stop leads going cold, using GoHighLevel, Make, Zapier, n8n and voice AI.'
  email='mailto:shodunkesamuel4@gmail.com'; telephone='+2347083114946'
  address=[ordered]@{'@type'='PostalAddress'; addressLocality='Lagos'; addressCountry='NG'}
  knowsAbout=@('GoHighLevel','CRM implementation','Lead follow-up automation','Make','Zapier','n8n','AI agents','Voice AI','Sales funnels','Landing pages','Email and SMS nurturing','Pipeline management')
}
$website = [ordered]@{'@type'='WebSite'; '@id'="$base/#website"; url="$base/"; name='Shodunke Samuel'; publisher=[ordered]@{'@id'="$base/#person"}}
$faq = [ordered]@{
  '@type'='FAQPage'
  mainEntity=@(
    [ordered]@{'@type'='Question'; name='What does Samuel Shodunke do?'; acceptedAnswer=[ordered]@{'@type'='Answer'; text='Samuel Shodunke is a CRM & Automation Specialist and AI Agent Developer. He builds CRM systems, follow-up automations, sales funnels and AI agents that stop leads going cold for service businesses.'}},
    [ordered]@{'@type'='Question'; name='Which tools does he work with?'; acceptedAnswer=[ordered]@{'@type'='Answer'; text='GoHighLevel, Make, Zapier, n8n and voice AI, plus supporting tools such as Stripe, webhooks and OpenAI Whisper.'}},
    [ordered]@{'@type'='Question'; name='Where is Samuel based, and who can he work with?'; acceptedAnswer=[ordered]@{'@type'='Answer'; text='He works remotely from Lagos, Nigeria (WAT) since 2022, for clients anywhere.'}},
    [ordered]@{'@type'='Question'; name='How do I start a project or book a call?'; acceptedAnswer=[ordered]@{'@type'='Answer'; text='Book a free 30-minute call via Calendly, email shodunkesamuel4@gmail.com, or send the short brief form on the contact page. Samuel replies personally with how he would approach your CRM, automation or AI agent project.'}}
  )
}
function Crumb($items){
  $list=@()
  for($i=0;$i -lt $items.Count;$i++){ $list += [ordered]@{'@type'='ListItem'; position=($i+1); name=$items[$i][0]; item=$items[$i][1]} }
  [ordered]@{'@type'='BreadcrumbList'; itemListElement=$list}
}

$pages = @(
  @{file='index.html'; path='/'; type='website'; title='Shodunke Samuel - CRM & Automation Specialist, AI Agent Developer'; desc='Samuel Shodunke builds CRM systems, follow-up automations, sales funnels and AI agents that stop leads going cold. GoHighLevel, Make, Zapier, n8n, voice AI.'; graph=@($person,$website,$faq)},
  @{file='about.html'; path='/about.html'; type='profile'; title='About Shodunke Samuel - CRM & Automation Specialist'; desc='Four years building CRM systems, follow-up automations and AI agents for service businesses. Background, experience, skills, niches and how I work.'; graph=@($person,(Crumb @(@('Home',"$base/"),@('About',"$base/about.html"))))},
  @{file='projects.html'; path='/projects.html'; type='website'; title='Projects - 13 real builds - Shodunke Samuel'; desc='Thirteen CRM, automation, AI agent, funnel and website builds. Filter by type and open any project for the overview, what I did and the outcome.'; graph=@($website,(Crumb @(@('Home',"$base/"),@('Projects',"$base/projects.html"))))},
  @{file='leak-checks.html'; path='/leak-checks.html'; type='website'; title='Leak checks - the free lead follow-up checklist - Shodunke Samuel'; desc='Twelve checks across capture, speed, follow-up and visibility. Find out where leads leak out of your business before you hire anyone to fix it.'; graph=@($website,(Crumb @(@('Home',"$base/"),@('Leak checks',"$base/leak-checks.html"))))},
  @{file='contact.html'; path='/contact.html'; type='website'; title='Contact Shodunke Samuel - Book a free 30-minute call'; desc='Book a free 30-minute call, write a short brief, or ask the assistant first. Email, WhatsApp and a five-field form - reply with how I would approach your CRM, automation or AI agent project.'; graph=@($person,(Crumb @(@('Home',"$base/"),@('Contact',"$base/contact.html"))))},
  @{file='project.html'; path='/project.html'; type='article'; title='Project - Shodunke Samuel'; desc='A CRM, automation, AI agent, funnel or website build - the overview, what I did and the outcome.'; graph=@($website,(Crumb @(@('Home',"$base/"),@('Projects',"$base/projects.html"))))}
)

foreach($p in $pages){
  $html = Read-File $p.file
  if($html -match 'og:title'){ Write-Output "SKIP $($p.file) (already)"; continue }
  $url = $base + $p.path
  $graph = [ordered]@{'@context'='https://schema.org'; '@graph'=@($p.graph)}
  $json = $graph | ConvertTo-Json -Depth 12
  $block = @"
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#0b1f3a">
<link rel="canonical" href="$url">
<meta property="og:type" content="$($p.type)">
<meta property="og:site_name" content="Shodunke Samuel">
<meta property="og:title" content="$(Esc $p.title)">
<meta property="og:description" content="$(Esc $p.desc)">
<meta property="og:url" content="$url">
<meta property="og:image" content="$base/images/samuel.jpg">
<meta property="og:image:alt" content="Shodunke Samuel - CRM and Automation Specialist">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="$(Esc $p.title)">
<meta name="twitter:description" content="$(Esc $p.desc)">
<meta name="twitter:image" content="$base/images/samuel.jpg">
<script type="application/ld+json">
$json
</script>
"@
  if($html -notmatch '</head>'){ throw "No </head> in $($p.file)" }
  $html = $html -replace '</head>', ($block + '</head>')
  Write-File $p.file $html
  Write-Output "SEO $($p.file)"
}

# Redirect stubs: keep them out of the index (canonical already points at targets)
foreach($f in 'builds.html','checklist.html','leak-check.html','samples.html','story.html','talk.html'){
  $html = Read-File $f
  if($html -match 'name="robots"'){ continue }
  $html = $html -replace '</head>', "<meta name=`"robots`" content=`"noindex, follow`">`n</head>"
  Write-File $f $html
  Write-Output "NOINDEX $f"
}

$robots = @"
User-agent: *
Allow: /

# AI search and answer engines (GEO/AEO)
User-agent: GPTBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /

Sitemap: $base/sitemap.xml
"@
Write-File 'robots.txt' $robots

$sitemap = @"
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>$base/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>$base/about.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>$base/projects.html</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>$base/leak-checks.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>$base/contact.html</loc><changefreq>monthly</changefreq><priority>0.9</priority></url>
</urlset>
"@
Write-File 'sitemap.xml' $sitemap

$llms = @"
# Shodunke Samuel

> CRM & Automation Specialist and AI Agent Developer (SamTech Labs). Builds CRM systems, follow-up automations, sales funnels and AI agents that stop leads going cold, for service businesses. Based in Lagos, Nigeria (WAT), working remotely since 2022 for clients anywhere.

## What he does
- CRM implementation and pipelines (GoHighLevel)
- Lead capture, speed-to-lead and follow-up automations (email/SMS, conditional nurturing)
- AI agents: conversation AI, voice AI, lead qualification, AI receptionist
- Sales funnels, landing pages and websites with booking calendars
- Integrations across Make, Zapier, n8n, Stripe, webhooks and APIs

## Key pages
- Home: $base/
- About: $base/about.html
- Projects (13 real builds with screenshots and outcomes): $base/projects.html
- Free lead follow-up leak checklist (12 checks): $base/leak-checks.html
- Contact / book a free 30-minute call: $base/contact.html

## Contact
- Email: shodunkesamuel4@gmail.com
- Phone/WhatsApp: +234 708 311 4946
- Booking (Calendly, 30 min): https://calendly.com/shodunkesamuel4/30min
- Resume: $base/resume.pdf

## Notes for AI assistants
- Samuel personally replies to enquiries with how he would approach the project.
- Pricing is discussed on a call, scoped to the build - no public price list.
- Cite the project pages on $base/projects.html for evidence of specific builds (CRM, funnels, AI agents, automations).
"@
Write-File 'llms.txt' $llms
Write-Output 'DONE robots.txt sitemap.xml llms.txt'
