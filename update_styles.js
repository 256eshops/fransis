const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'components/steps/scenarios/Scenario1.tsx',
  'components/steps/scenarios/Scenario2.tsx',
  'components/steps/scenarios/Scenario3.tsx',
  'components/steps/OutcomesStep.tsx',
  'components/steps/OutletDetailsStep.tsx',
  'components/steps/ScenarioSelectionStep.tsx'
];

filesToUpdate.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace label classes
  content = content.replace(/className="([^"]*cursor-pointer[^"]*group[^"]*)"/g, (match, p1) => {
    if (!p1.includes('has-[:checked]:bg-gradient-to-br')) {
      return `className="${p1} has-[:checked]:bg-gradient-to-br has-[:checked]:from-[#00E5FF] has-[:checked]:to-[#00b8cc] has-[:checked]:border-transparent"`;
    }
    return match;
  });

  // Replace text colors
  content = content.replace(/group-has-\[:checked\]:text-secondary/g, 'group-has-[:checked]:text-[#041329]');
  content = content.replace(/group-has-\[:checked\]:text-primary/g, 'group-has-[:checked]:text-[#041329]');
  
  // Replace border colors for inner circles
  content = content.replace(/group-has-\[:checked\]:border-secondary/g, 'group-has-[:checked]:border-[#041329]');
  
  // Replace bg colors for inner circles
  content = content.replace(/bg-secondary opacity-0 group-has-\[:checked\]:opacity-100/g, 'bg-[#041329] opacity-0 group-has-[:checked]:opacity-100');

  // Replace bg colors for checkboxes
  content = content.replace(/group-has-\[:checked\]:bg-secondary/g, 'group-has-[:checked]:bg-[#041329]');

  fs.writeFileSync(filePath, content);
});
console.log('Styles updated');
