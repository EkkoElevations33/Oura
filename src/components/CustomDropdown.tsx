import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface Option {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  name?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  className = '',
  placeholder = 'Select an option',
  name
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionsContainerRef = useRef<HTMLUListElement>(null);
  const selectedOptionRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selectedOption = options.find(option => option.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Scroll to selected option when dropdown opens
  useEffect(() => {
    if (isOpen && optionsContainerRef.current && selectedOptionRef.current) {
      const container = optionsContainerRef.current;
      const selected = selectedOptionRef.current;
      
      // Calculate the scroll position to center the selected item
      const containerHeight = container.clientHeight;
      const selectedHeight = selected.clientHeight;
      const selectedTop = selected.offsetTop;
      
      // Scroll the selected option into view with padding
      container.scrollTop = selectedTop - (containerHeight / 2) + (selectedHeight / 2);
    }
  }, [isOpen]);

  // Handle keyboard interactions
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          setIsOpen(true);
          event.preventDefault();
        }
        return;
      }

      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        
        const currentIndex = options.findIndex(option => option.value === value);
        let newIndex;
        
        if (event.key === 'ArrowDown') {
          newIndex = Math.min(currentIndex + 1, options.length - 1);
        } else {
          newIndex = Math.max(currentIndex - 1, 0);
        }
        
        onChange(options[newIndex].value);
        
        // Ensure the newly selected option is visible
        if (optionsContainerRef.current) {
          const selectedOption = optionsContainerRef.current.children[newIndex] as HTMLElement;
          if (selectedOption) {
            selectedOption.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
        }
      } else if (event.key === 'Enter' || event.key === ' ') {
        setIsOpen(false);
        event.preventDefault();
      } else if (event.key === 'Tab') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.removeEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, value, options, onChange]);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleSelect = (option: Option) => {
    onChange(option.value);
    setIsOpen(false);
  };

  // Calculate dropdown position
  const getDropdownPosition = () => {
    if (triggerRef.current && typeof window !== 'undefined') {
      const buttonRect = triggerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - buttonRect.bottom;
      
      // If there's not enough space below, position above
      if (spaceBelow < 240 && buttonRect.top > 240) {
        return {
          bottom: '100%',
          marginBottom: '4px',
          marginTop: '0'
        };
      }
    }
    
    // Default position below
    return {
      top: '100%',
      marginTop: '4px',
      marginBottom: '0'
    };
  };

  const dropdownPosition = getDropdownPosition();

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      {/* Hidden native select for form submission */}
      <select 
        name={name} 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      {/* Custom dropdown trigger */}
      <button
        ref={triggerRef}
        type="button"
        className="w-full p-2.5 bg-white/10 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 flex items-center justify-between"
        onClick={toggleDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select pricing plan"
      >
        <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          size={18}
          className={`text-purple-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div 
          className="absolute z-[999] w-full bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-lg shadow-xl border border-purple-500/30 overflow-hidden transition-opacity duration-200 animate-fadeIn"
          role="dialog"
          style={{
            ...dropdownPosition,
            minWidth: triggerRef.current ? `${triggerRef.current.offsetWidth}px` : 'auto'
          }}
        >
          <ul 
            ref={optionsContainerRef}
            className="dropdown-scrollable custom-scrollbar py-1"
            role="listbox"
            aria-activedescendant={selectedOption ? `option-${selectedOption.value}` : undefined}
            tabIndex={-1}
          >
            {options.map((option) => (
              <li
                key={option.value}
                id={`option-${option.value}`}
                ref={option.value === value ? selectedOptionRef : null}
                className={`px-4 py-3 cursor-pointer transition-colors duration-150 hover:bg-white/10 whitespace-normal break-words ${
                  option.value === value 
                    ? 'bg-purple-500/20 text-white font-medium' 
                    : 'text-gray-300'
                }`}
                onClick={() => handleSelect(option)}
                role="option"
                aria-selected={option.value === value}
                tabIndex={0}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;