import { HelpCircle, Cpu, Compass } from 'lucide-react';

export default function ComponentInfo({ component }) {
  return (
    <div className="component-info-panel">
      <div className="info-block">
        <div className="info-block-header">
          <HelpCircle size={17} className="info-icon" />
          <h3>WHAT IS IT?</h3>
        </div>
        <p>{component.whatIsIt}</p>
      </div>

      <div className="info-block">
        <div className="info-block-header">
          <Cpu size={17} className="info-icon" />
          <h3>HOW DOES IT WORK?</h3>
        </div>
        <p>{component.howDoesItWork}</p>
      </div>

      <div className="info-block">
        <div className="info-block-header">
          <Compass size={17} className="info-icon" />
          <h3>WHERE IS IT USED?</h3>
        </div>
        <p>{component.whereUsed}</p>
      </div>
    </div>
  );
}
