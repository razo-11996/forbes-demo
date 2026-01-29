import classNames from 'classnames';

export function cn(...args: Parameters<typeof classNames>) {
  return classNames(...args);
}
