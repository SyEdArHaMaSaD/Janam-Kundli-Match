# 🤝 Contributing Guidelines

Thank you for considering contributing to the AI Astrology Consultation App!

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Testing Requirements](#testing-requirements)

---

## 📜 Code of Conduct

### Our Pledge

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism gracefully
- Focus on what's best for the project
- Show empathy towards others

---

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/astrology-app.git
cd astrology-app
```

### 2. Setup Development Environment

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

---

## 💻 Development Workflow

### Branch Naming Convention

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

Examples:
```bash
feature/voice-language-selection
fix/chat-scroll-issue
docs/api-endpoints
refactor/auth-service
```

### Development Process

1. **Create issue** (if doesn't exist)
2. **Create branch** from `main`
3. **Make changes** following coding standards
4. **Test thoroughly**
5. **Commit** with clear messages
6. **Push** to your fork
7. **Create Pull Request**

---

## 📝 Coding Standards

### JavaScript/React Native

```javascript
// ✅ Good
const getUserProfile = async (userId) => {
  try {
    const response = await api.getProfile(userId);
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};

// ❌ Bad
const getprof = async (id) => {
  let resp = await api.getProfile(id);
  return resp.data;
};
```

### Naming Conventions

**Variables & Functions:**
```javascript
// camelCase
const userName = 'John';
const getUserData = () => {};
```

**Components:**
```javascript
// PascalCase
const UserProfile = () => {};
const ChatMessage = () => {};
```

**Constants:**
```javascript
// UPPER_SNAKE_CASE
const API_URL = 'http://...';
const MAX_RETRIES = 3;
```

**Files:**
```
components/UserProfile.js      // PascalCase for components
services/authService.js        // camelCase for utilities
constants/config.js            // camelCase
```

### Code Structure

```javascript
// 1. Imports (grouped)
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { COLORS } from '../constants/config';

// 2. Component
const MyComponent = ({ prop1, prop2 }) => {
  // 3. State
  const [data, setData] = useState(null);
  
  // 4. Hooks
  const { user } = useAuth();
  
  // 5. Effects
  useEffect(() => {
    fetchData();
  }, []);
  
  // 6. Functions
  const fetchData = async () => {
    // Implementation
  };
  
  // 7. Render
  return (
    <View>
      <Text>Content</Text>
    </View>
  );
};

// 8. Export
export default MyComponent;
```

### Comments

```javascript
// ✅ Good: Explain WHY, not WHAT
// Retry failed requests due to network instability
const retryRequest = async () => { ... };

// ✅ Good: Complex logic explanation
// Calculate moon phase based on Julian day number
// Algorithm from "Astronomical Algorithms" by Jean Meeus
const calculateMoonPhase = (date) => { ... };

// ❌ Bad: Obvious comments
// Set the name variable
const name = 'John';

// ❌ Bad: Commented out code (use git history instead)
// const oldFunction = () => { ... };
```

### Error Handling

```javascript
// ✅ Good: Proper error handling
try {
  const result = await riskyOperation();
  return result;
} catch (error) {
  console.error('Operation failed:', error);
  // Handle gracefully
  return fallbackValue;
}

// ❌ Bad: Silent failures
try {
  await riskyOperation();
} catch (error) {
  // Nothing
}
```

---

## 📝 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

### Examples

```bash
# Good commits
feat(chat): add voice speed control
fix(auth): resolve token expiration issue
docs(api): update endpoint documentation
refactor(profile): simplify profile update logic
test(kundli): add unit tests for kundli generation

# With body
feat(chat): add voice language selection

Users can now select voice language from profile settings.
Supports English, Hindi, and Tamil.

Closes #123

# Bad commits
update stuff
fixed bug
changes
```

### Commit Best Practices

1. **One logical change per commit**
2. **Write in present tense**: "add" not "added"
3. **Keep subject line under 50 characters**
4. **Explain WHY, not WHAT** in body
5. **Reference issues**: "Closes #123"

---

## 🔀 Pull Request Process

### Before Creating PR

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.logs in production code
- [ ] Branch is up-to-date with main

### Creating PR

1. **Title**: Clear and descriptive
   ```
   Add voice language selection feature
   Fix chat scroll to bottom issue
   ```

2. **Description Template**:
   ```markdown
   ## What
   Brief description of changes
   
   ## Why
   Reason for the change
   
   ## How
   Technical implementation details
   
   ## Testing
   How to test the changes
   
   ## Screenshots
   (if applicable)
   
   ## Related Issues
   Closes #123
   ```

3. **Checklist**:
   - [ ] Code works locally
   - [ ] Tests pass
   - [ ] Documentation updated
   - [ ] No breaking changes
   - [ ] Backward compatible

### PR Review Process

1. **Automated checks** must pass
2. **Code review** by maintainer
3. **Changes requested** - address feedback
4. **Approval** - ready to merge
5. **Merge** - squash and merge preferred

---

## 🧪 Testing Requirements

### Backend Tests

```javascript
// Example test
describe('Auth Controller', () => {
  it('should register new user', async () => {
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'test123'
    };
    
    const response = await request(app)
      .post('/api/auth/register')
      .send(userData);
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBeDefined();
  });
});
```

### Frontend Tests

```javascript
// Example component test
import { render, fireEvent } from '@testing-library/react-native';
import LoginScreen from './LoginScreen';

test('shows error on invalid login', async () => {
  const { getByText, getByPlaceholderText } = render(<LoginScreen />);
  
  const emailInput = getByPlaceholderText('Email');
  const loginButton = getByText('Login');
  
  fireEvent.changeText(emailInput, 'invalid@example.com');
  fireEvent.press(loginButton);
  
  // Assert error message appears
  expect(getByText('Invalid credentials')).toBeTruthy();
});
```

### Test Coverage

Aim for:
- **Unit tests**: 80%+ coverage
- **Integration tests**: Key user flows
- **E2E tests**: Critical paths

---

## 📚 Documentation

### Code Documentation

```javascript
/**
 * Generate kundli based on birth details
 * @param {Object} userData - User's birth information
 * @param {Date} userData.dateOfBirth - Date of birth
 * @param {string} userData.timeOfBirth - Time in HH:MM format
 * @param {string} userData.placeOfBirth - Place of birth
 * @returns {Promise<Object>} Generated kundli data
 * @throws {Error} If birth details are invalid
 */
async function generateKundli(userData) {
  // Implementation
}
```

### README Updates

When adding features, update:
- Main README.md
- Feature-specific documentation
- API documentation (if applicable)

---

## 🎨 Design Guidelines

### UI/UX Principles

1. **Consistency**: Follow existing patterns
2. **Accessibility**: Support screen readers
3. **Performance**: Optimize for speed
4. **Responsive**: Works on all screen sizes

### Component Design

```javascript
// Reusable, configurable components
const Button = ({ 
  onPress, 
  title, 
  variant = 'primary',
  disabled = false,
  loading = false 
}) => {
  // Implementation
};
```

---

## 🐛 Bug Reports

### Bug Report Template

```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- OS: iOS 16
- Device: iPhone 14
- App Version: 1.0.0

**Additional Context**
Any other relevant information
```

---

## ✨ Feature Requests

### Feature Request Template

```markdown
**Feature Description**
Clear description of the proposed feature

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should it work?

**Alternatives Considered**
Other approaches you've thought about

**Additional Context**
Mockups, examples, references
```

---

## 📊 Performance Guidelines

### Optimization Tips

1. **Avoid unnecessary re-renders**
```javascript
// Use React.memo for expensive components
export default React.memo(ExpensiveComponent);
```

2. **Optimize images**
```javascript
// Use appropriate image sizes
// Compress images before adding
```

3. **Lazy load when possible**
```javascript
const HeavyComponent = lazy(() => import('./HeavyComponent'));
```

---

## 🔒 Security Guidelines

1. **Never commit secrets**
2. **Validate all inputs**
3. **Sanitize user data**
4. **Use HTTPS in production**
5. **Keep dependencies updated**

```bash
# Check for vulnerabilities
npm audit
npm audit fix
```

---

## 📞 Communication

### Channels

- **Issues**: Bug reports, features
- **Pull Requests**: Code changes
- **Discussions**: General questions

### Response Times

- Critical bugs: 24 hours
- Features/enhancements: 1 week
- Questions: 2-3 days

---

## 🎓 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [MongoDB University](https://university.mongodb.com/)
- [Expo Documentation](https://docs.expo.dev/)

---

## 🙏 Thank You!

Your contributions make this project better for everyone!

**Questions?** Open an issue or start a discussion.

**Happy Coding!** 🚀

