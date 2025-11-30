import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Container } from './Container';
import { Leaf, User, Settings, LayoutDashboard, BookOpen, FolderOpen, FileText, LogOut, Shield } from 'lucide-react';

export function Navbar({ isAdmin, onLogout }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <Container>
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <span className="text-xl text-gray-900">EcoLearn</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/dashboard">
              <Button variant="ghost" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link to="/lessons">
              <Button variant="ghost" className="gap-2">
                <BookOpen className="h-4 w-4" />
                Lessons
              </Button>
            </Link>
            <Link to="/projects">
              <Button variant="ghost" className="gap-2">
                <FolderOpen className="h-4 w-4" />
                Projects
              </Button>
            </Link>
            <Link to="/resources">
              <Button variant="ghost" className="gap-2">
                <FileText className="h-4 w-4" />
                Resources
              </Button>
            </Link>
            {isAdmin && (
              <Link to="/admin">
                <Button variant="ghost" className="gap-2">
                  <Shield className="h-4 w-4" />
                  Admin
                </Button>
              </Link>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-2">
            <Link to="/profile">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/settings">
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Container>
    </nav>
  );
}
