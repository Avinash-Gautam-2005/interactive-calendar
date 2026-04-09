import { useState, useEffect } from 'react';
import HeroPanel from './HeroPanel';
import CalendarPanel from './CalendarPanel';
import NotesSidebar from './NotesSidebar';

export default function CalendarLayout () {
  const [ currentMonth, setCurrentMonth ] = useState( new Date() );

  // Start and End dates for range selection
  const [ startDate, setStartDate ] = useState( null );
  const [ endDate, setEndDate ] = useState( null );
  const [ activeTab, setActiveTab ] = useState( 'start' );

  // Notes & Tasks state
  const [ notes, setNotes ] = useState( () => {
    const saved = localStorage.getItem( 'monthly-notes' );
    if ( !saved ) return {};
    try {
      const parsed = JSON.parse( saved );
      // Backwards compatibility: migrate legacy string notes to objects
      for ( const [ key, value ] of Object.entries( parsed ) ) {
        if ( typeof value === 'string' ) {
          parsed[ key ] = value.trim() ? [ { id: Date.now() + Math.random(), text: value, completed: false, tag: 'blue' } ] : [];
        }
      }
      return parsed;
    } catch ( e ) {
      return {};
    }
  } );

  useEffect( () => {
    localStorage.setItem( 'monthly-notes', JSON.stringify( notes ) );
  }, [ notes ] );

  const handleDateClick = ( date ) => {
    if ( activeTab === 'start' ) {
      const newDate = new Date( date );
      newDate.setHours( 0, 0, 0, 0 );
      setStartDate( newDate );
      if ( endDate && newDate > endDate ) {
        setEndDate( null );
      }
      setActiveTab( 'end' );
    } else {
      const newDate = new Date( date );
      newDate.setHours( 0, 0, 0, 0 );

      if ( startDate && newDate < startDate ) {
        setStartDate( newDate );
        setActiveTab( 'end' );
      } else {
        setEndDate( newDate );
      }
    }
  };



  const currentMonthKey = `${ currentMonth.getFullYear() }-${ currentMonth.getMonth() }`;
  const currentMonthNotes = notes[ currentMonthKey ] || [];

  const updateNotes = ( newText ) => {
    setNotes( prev => ( {
      ...prev,
      [ currentMonthKey ]: newText
    } ) );
  };

  return (
    <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto bg-white/80 dark:bg-slate-800/90 backdrop-blur-2xl border border-white/20 dark:border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden min-h-[700px] md:h-[750px] transition-colors duration-500">
      <div className="w-full md:w-1/3 shrink-0 relative md:h-full">
        <HeroPanel currentMonth={ currentMonth } />
      </div>

      <div className="w-full md:w-2/3 flex flex-col md:flex-row h-full min-h-0">
        <div className="w-full md:w-[65%] flex-grow min-h-0 h-full">
          <CalendarPanel
            currentMonth={ currentMonth }
            setCurrentMonth={ setCurrentMonth }
            startDate={ startDate }
            endDate={ endDate }
            handleDateClick={ handleDateClick }
            activeTab={ activeTab }
            setActiveTab={ setActiveTab }
            setStartDate={ setStartDate }
            setEndDate={ setEndDate }
          />
        </div>

        <div className="w-full md:w-[35%] shrink-0 min-h-0 h-full">
          <NotesSidebar
            notes={ currentMonthNotes }
            updateNotes={ updateNotes }
            currentMonth={ currentMonth }
          />
        </div>
      </div>
    </div>
  );
}
