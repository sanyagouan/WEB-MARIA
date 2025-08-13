#!/bin/bash

# MIT Interior Design - Image Optimization Script
# Optimizes images for web performance and creates WebP versions

set -e

echo "🎨 MIT Interior Design - Image Optimization"
echo "=========================================="

# Check if required tools are installed
check_dependencies() {
    echo "🔍 Checking dependencies..."
    
    if ! command -v convert &> /dev/null; then
        echo "❌ ImageMagick not found. Installing..."
        if command -v apt-get &> /dev/null; then
            sudo apt-get update && sudo apt-get install -y imagemagick
        elif command -v yum &> /dev/null; then
            sudo yum install -y ImageMagick
        else
            echo "❌ Please install ImageMagick manually"
            exit 1
        fi
    fi
    
    if ! command -v cwebp &> /dev/null; then
        echo "❌ WebP tools not found. Installing..."
        if command -v apt-get &> /dev/null; then
            sudo apt-get install -y webp
        elif command -v yum &> /dev/null; then
            sudo yum install -y libwebp-tools
        else
            echo "❌ Please install WebP tools manually"
            exit 1
        fi
    fi
    
    echo "✅ Dependencies OK"
}

# Create optimized directories
create_directories() {
    echo "📁 Creating directories..."
    
    mkdir -p images/optimized
    mkdir -p images/webp
    mkdir -p images/thumbnails
    mkdir -p images/placeholders
    
    echo "✅ Directories created"
}

# Optimize JPEG images
optimize_jpeg() {
    local input_file="$1"
    local output_file="$2"
    local quality="$3"
    local max_width="$4"
    
    echo "🖼️  Optimizing: $(basename "$input_file")"
    
    # Get original dimensions
    local dimensions=$(identify -format "%wx%h" "$input_file" 2>/dev/null)
    local width=$(echo "$dimensions" | cut -d'x' -f1)
    local height=$(echo "$dimensions" | cut -d'x' -f2)
    
    # Calculate new dimensions maintaining aspect ratio
    if [ "$width" -gt "$max_width" ]; then
        local ratio=$(echo "scale=2; $max_width / $width" | bc -l 2>/dev/null || echo "0.8")
        local new_width=$max_width
        local new_height=$(echo "$height * $ratio" | bc -l 2>/dev/null | cut -d. -f1)
    else
        local new_width=$width
        local new_height=$height
    fi
    
    # Optimize JPEG
    convert "$input_file" \
        -resize "${new_width}x${new_height}" \
        -quality "$quality" \
        -strip \
        -interlace Plane \
        -sampling-factor 4:2:0 \
        "$output_file"
    
    # Get file sizes
    local original_size=$(stat -c%s "$input_file" 2>/dev/null || stat -f%z "$input_file" 2>/dev/null)
    local optimized_size=$(stat -c%s "$output_file" 2>/dev/null || stat -f%z "$output_file" 2>/dev/null)
    local savings=$((original_size - optimized_size))
    local savings_percent=$(echo "scale=1; $savings * 100 / $original_size" | bc -l 2>/dev/null || echo "0")
    
    echo "   📊 Original: $(numfmt --to=iec $original_size) → Optimized: $(numfmt --to=iec $optimized_size)"
    echo "   💾 Savings: $(numfmt --to=iec $savings) ($savings_percent%)"
}

# Create WebP version
create_webp() {
    local input_file="$1"
    local output_file="$2"
    local quality="$3"
    
    echo "🌐 Creating WebP: $(basename "$output_file")"
    
    cwebp -q "$quality" -m 6 -af -f 50 -sharpness 0 -mt -v "$input_file" -o "$output_file"
    
    # Get file sizes
    local jpeg_size=$(stat -c%s "$input_file" 2>/dev/null || stat -f%z "$input_file" 2>/dev/null)
    local webp_size=$(stat -c%s "$output_file" 2>/dev/null || stat -f%z "$output_file" 2>/dev/null)
    local savings=$((jpeg_size - webp_size))
    local savings_percent=$(echo "scale=1; $savings * 100 / $jpeg_size" | bc -l 2>/dev/null || echo "0")
    
    echo "   📊 JPEG: $(numfmt --to=iec $jpeg_size) → WebP: $(numfmt --to=iec $webp_size)"
    echo "   💾 Savings: $(numfmt --to=iec $savings) ($savings_percent%)"
}

# Create thumbnail
create_thumbnail() {
    local input_file="$1"
    local output_file="$2"
    
    echo "🖼️  Creating thumbnail: $(basename "$output_file")"
    
    convert "$input_file" \
        -resize 400x300^ \
        -gravity center \
        -extent 400x300 \
        -quality 75 \
        -strip \
        "$output_file"
}

# Create placeholder
create_placeholder() {
    local input_file="$1"
    local output_file="$2"
    
    echo "🎭 Creating placeholder: $(basename "$output_file")"
    
    convert "$input_file" \
        -resize 20x20 \
        -blur 0x2 \
        -resize 400x300 \
        -quality 30 \
        -strip \
        "$output_file"
}

# Process all images
process_images() {
    echo "🚀 Processing images..."
    
    local total_images=0
    local total_original_size=0
    local total_optimized_size=0
    
    # Process JPEG images from DESCARGA-LINKELIND
    if [ -d "DESCARGA-LINKELIND" ]; then
        echo "📂 Processing DESCARGA-LINKELIND directory..."
        
        find DESCARGA-LINKELIND -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) | while read -r image; do
            local filename=$(basename "$image" | sed 's/\.[^.]*$//')
            local extension=$(echo "$image" | sed 's/.*\.//')
            
            # Skip if already processed
            if [ -f "images/optimized/${filename}-optimized.jpg" ]; then
                echo "⏭️  Skipping already processed: $filename"
                continue
            fi
            
            total_images=$((total_images + 1))
            
            # Get original file size
            local original_size=$(stat -c%s "$image" 2>/dev/null || stat -f%z "$image" 2>/dev/null)
            total_original_size=$((total_original_size + original_size))
            
            # Create optimized versions
            optimize_jpeg "$image" "images/optimized/${filename}-optimized.jpg" 80 1200
            create_webp "images/optimized/${filename}-optimized.jpg" "images/webp/${filename}.webp" 80
            create_thumbnail "$image" "images/thumbnails/${filename}-thumb.jpg"
            create_placeholder "$image" "images/placeholders/${filename}-placeholder.jpg"
            
            # Get optimized file size
            local optimized_size=$(stat -c%s "images/optimized/${filename}-optimized.jpg" 2>/dev/null || stat -f%z "images/optimized/${filename}-optimized.jpg" 2>/dev/null)
            total_optimized_size=$((total_optimized_size + optimized_size))
            
            echo "✅ Completed: $filename"
            echo ""
        done
    fi
    
    # Process PNG images if any
    if [ -d "DESCARGA-LINKELIND" ]; then
        echo "📂 Processing PNG images..."
        
        find DESCARGA-LINKELIND -type f -iname "*.png" | while read -r image; do
            local filename=$(basename "$image" | sed 's/\.[^.]*$//')
            
            if [ -f "images/optimized/${filename}-optimized.png" ]; then
                echo "⏭️  Skipping already processed: $filename"
                continue
            fi
            
            echo "🖼️  Converting PNG: $filename"
            
            # Convert PNG to optimized JPEG
            convert "$image" \
                -background white \
                -alpha remove \
                -alpha off \
                -resize 1200x1200 \
                -quality 85 \
                -strip \
                "images/optimized/${filename}-optimized.jpg"
            
            # Create WebP version
            create_webp "images/optimized/${filename}-optimized.jpg" "images/webp/${filename}.webp" 80
            
            echo "✅ Completed: $filename"
        done
    fi
}

# Generate performance report
generate_report() {
    echo ""
    echo "📊 Performance Report"
    echo "===================="
    
    local total_original_size=$(du -sb DESCARGA-LINKELIND 2>/dev/null | cut -f1 || echo "0")
    local total_optimized_size=$(du -sb images/optimized 2>/dev/null | cut -f1 || echo "0")
    local total_webp_size=$(du -sb images/webp 2>/dev/null | cut -f1 || echo "0")
    
    if [ "$total_original_size" -gt 0 ] && [ "$total_optimized_size" -gt 0 ]; then
        local savings=$((total_original_size - total_optimized_size))
        local savings_percent=$(echo "scale=1; $savings * 100 / $total_original_size" | bc -l 2>/dev/null || echo "0")
        
        echo "📁 Original size: $(numfmt --to=iec $total_original_size)"
        echo "🖼️  Optimized size: $(numfmt --to=iec $total_optimized_size)"
        echo "🌐 WebP size: $(numfmt --to=iec $total_webp_size)"
        echo "💾 Total savings: $(numfmt --to=iec $savings) ($savings_percent%)"
        
        # Calculate estimated loading time improvement
        local original_mb=$(echo "scale=2; $total_original_size / 1048576" | bc -l 2>/dev/null || echo "0")
        local optimized_mb=$(echo "scale=2; $total_optimized_size / 1048576" | bc -l 2>/dev/null || echo "0")
        
        echo ""
        echo "⚡ Performance Impact:"
        echo "   🐌 Original loading time: ~$(echo "scale=1; $original_mb * 2" | bc -l 2>/dev/null || echo "0") seconds (3G)"
        echo "   🚀 Optimized loading time: ~$(echo "scale=1; $optimized_mb * 2" | bc -l 2>/dev/null || echo "0") seconds (3G)"
        echo "   🎯 Improvement: ~$(echo "scale=1; $savings_percent" | bc -l 2>/dev/null || echo "0")% faster"
    fi
}

# Create responsive image HTML
create_responsive_html() {
    echo ""
    echo "📝 Creating responsive image HTML..."
    
    cat > responsive-images-example.html << 'EOF'
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Images Example</title>
    <style>
        .responsive-image {
            width: 100%;
            height: auto;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        .image-container {
            max-width: 800px;
            margin: 2rem auto;
            padding: 0 1rem;
        }
    </style>
</head>
<body>
    <div class="image-container">
        <h1>Ejemplo de Imágenes Responsivas</h1>
        
        <!-- Responsive image with WebP support -->
        <picture>
            <source srcset="images/webp/MERENDERO-LAPUEBLA.webp" type="image/webp">
            <source srcset="images/optimized/MERENDERO-LAPUEBLA-images-2-optimized.jpg" type="image/jpeg">
            <img src="images/optimized/MERENDERO-LAPUEBLA-images-2-optimized.jpg" 
                 alt="Merendero en Lapuebla" 
                 class="responsive-image"
                 loading="lazy">
        </picture>
        
        <h2>Ventajas de esta implementación:</h2>
        <ul>
            <li><strong>WebP:</strong> 25-35% más pequeño que JPEG</li>
            <li><strong>Lazy Loading:</strong> Carga solo cuando es visible</li>
            <li><strong>Responsive:</strong> Se adapta a todos los dispositivos</li>
            <li><strong>Fallback:</strong> JPEG como respaldo para navegadores antiguos</li>
        </ul>
    </div>
</body>
</html>
EOF

    echo "✅ Created responsive-images-example.html"
}

# Main execution
main() {
    echo "🚀 Starting image optimization..."
    
    check_dependencies
    create_directories
    process_images
    generate_report
    create_responsive_html
    
    echo ""
    echo "🎉 Image optimization completed!"
    echo ""
    echo "📁 Generated files:"
    echo "   • images/optimized/ - JPEG optimizados"
    echo "   • images/webp/ - Versiones WebP"
    echo "   • images/thumbnails/ - Miniaturas"
    echo "   • images/placeholders/ - Placeholders"
    echo ""
    echo "🔧 Next steps:"
    echo "   1. Update HTML to use optimized images"
    echo "   2. Implement responsive images with WebP"
    echo "   3. Add lazy loading to all images"
    echo "   4. Test performance improvements"
    echo ""
    echo "📊 Check the performance report above for details"
}

# Run main function
main "$@"