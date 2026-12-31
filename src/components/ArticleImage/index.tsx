import React from 'react';
import classes from './Images.module.scss';
import { ImageSize } from "../../shared/enums"
import { combineClasses, transformImagePaths } from '../../utils/utils';
import Zoom from 'react-medium-image-zoom'

interface IArticleImage {
    src: string,
    caption?: React.ReactNode,
    size?: ImageSize,
    alt?: string,
    className?: string,
    maxHeight?: string
}
const Image = ({ src, caption, size = ImageSize.DEFAULT, alt, className, maxHeight }: IArticleImage) => {
    return (
        <div className={combineClasses(classes.article_image, classes.article_image__wrapper, className, classes['size_' + size], 'display-block mx-auto my-5')}>
            <Zoom>
                <img 
                    src={transformImagePaths(src)} 
                    alt={alt} 
                    width="100%" 
                    style={maxHeight ? { maxHeight, objectFit: 'contain' } : undefined}
                    className={combineClasses('block rounded-2xl')} 
                />
            </Zoom>
            {
                caption &&
                <p className={combineClasses(classes.article_image__caption, "mb-0 mt-2 text-sm w-full text-center")}>{caption}</p>
            }
        </div>
    )
}

export default Image